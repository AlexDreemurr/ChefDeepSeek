/*! For license information please see main.e34ecea2.js.LICENSE.txt */
(() => {
  "use strict";
  var e = {
      240(e) {
        var t = Object.prototype.hasOwnProperty,
          n = Object.prototype.toString,
          u = Object.defineProperty,
          r = Object.getOwnPropertyDescriptor,
          o = function (e) {
            return "function" === typeof Array.isArray
              ? Array.isArray(e)
              : "[object Array]" === n.call(e);
          },
          i = function (e) {
            if (!e || "[object Object]" !== n.call(e)) return !1;
            var u,
              r = t.call(e, "constructor"),
              o =
                e.constructor &&
                e.constructor.prototype &&
                t.call(e.constructor.prototype, "isPrototypeOf");
            if (e.constructor && !r && !o) return !1;
            for (u in e);
            return "undefined" === typeof u || t.call(e, u);
          },
          l = function (e, t) {
            u && "__proto__" === t.name
              ? u(e, t.name, {
                  enumerable: !0,
                  configurable: !0,
                  value: t.newValue,
                  writable: !0,
                })
              : (e[t.name] = t.newValue);
          },
          a = function (e, n) {
            if ("__proto__" === n) {
              if (!t.call(e, n)) return;
              if (r) return r(e, n).value;
            }
            return e[n];
          };
        e.exports = function e() {
          var t,
            n,
            u,
            r,
            s,
            c,
            d = arguments[0],
            f = 1,
            p = arguments.length,
            h = !1;
          for (
            "boolean" === typeof d &&
              ((h = d), (d = arguments[1] || {}), (f = 2)),
              (null == d ||
                ("object" !== typeof d && "function" !== typeof d)) &&
                (d = {});
            f < p;
            ++f
          )
            if (null != (t = arguments[f]))
              for (n in t)
                (u = a(d, n)),
                  d !== (r = a(t, n)) &&
                    (h && r && (i(r) || (s = o(r)))
                      ? (s
                          ? ((s = !1), (c = u && o(u) ? u : []))
                          : (c = u && i(u) ? u : {}),
                        l(d, { name: n, newValue: e(h, c, r) }))
                      : "undefined" !== typeof r &&
                        l(d, { name: n, newValue: r }));
          return d;
        };
      },
      106(e) {
        var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
          n = /\n/g,
          u = /^\s*/,
          r = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
          o = /^:\s*/,
          i = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
          l = /^[;\s]*/,
          a = /^\s+|\s+$/g,
          s = "";
        function c(e) {
          return e ? e.replace(a, s) : s;
        }
        e.exports = function (e, a) {
          if ("string" !== typeof e)
            throw new TypeError("First argument must be a string");
          if (!e) return [];
          a = a || {};
          var d = 1,
            f = 1;
          function p(e) {
            var t = e.match(n);
            t && (d += t.length);
            var u = e.lastIndexOf("\n");
            f = ~u ? e.length - u : f + e.length;
          }
          function h() {
            var e = { line: d, column: f };
            return function (t) {
              return (t.position = new D(e)), y(), t;
            };
          }
          function D(e) {
            (this.start = e),
              (this.end = { line: d, column: f }),
              (this.source = a.source);
          }
          function m(t) {
            var n = new Error(a.source + ":" + d + ":" + f + ": " + t);
            if (
              ((n.reason = t),
              (n.filename = a.source),
              (n.line = d),
              (n.column = f),
              (n.source = e),
              !a.silent)
            )
              throw n;
          }
          function g(t) {
            var n = t.exec(e);
            if (n) {
              var u = n[0];
              return p(u), (e = e.slice(u.length)), n;
            }
          }
          function y() {
            g(u);
          }
          function v(e) {
            var t;
            for (e = e || []; (t = F()); ) !1 !== t && e.push(t);
            return e;
          }
          function F() {
            var t = h();
            if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
              for (
                var n = 2;
                s != e.charAt(n) &&
                ("*" != e.charAt(n) || "/" != e.charAt(n + 1));

              )
                ++n;
              if (((n += 2), s === e.charAt(n - 1)))
                return m("End of comment missing");
              var u = e.slice(2, n - 2);
              return (
                (f += 2),
                p(u),
                (e = e.slice(n)),
                (f += 2),
                t({ type: "comment", comment: u })
              );
            }
          }
          function C() {
            var e = h(),
              n = g(r);
            if (n) {
              if ((F(), !g(o))) return m("property missing ':'");
              var u = g(i),
                a = e({
                  type: "declaration",
                  property: c(n[0].replace(t, s)),
                  value: u ? c(u[0].replace(t, s)) : s,
                });
              return g(l), a;
            }
          }
          return (
            (D.prototype.content = e),
            y(),
            (function () {
              var e,
                t = [];
              for (v(t); (e = C()); ) !1 !== e && (t.push(e), v(t));
              return t;
            })()
          );
        };
      },
      4(e, t, n) {
        var u = n(853),
          r = n(43),
          o = n(950);
        function i(e) {
          var t = "https://react.dev/errors/" + e;
          if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
              t += "&args[]=" + encodeURIComponent(arguments[n]);
          }
          return (
            "Minified React error #" +
            e +
            "; visit " +
            t +
            " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
          );
        }
        function l(e) {
          return !(
            !e ||
            (1 !== e.nodeType && 9 !== e.nodeType && 11 !== e.nodeType)
          );
        }
        function a(e) {
          var t = e,
            n = e;
          if (e.alternate) for (; t.return; ) t = t.return;
          else {
            e = t;
            do {
              0 !== (4098 & (t = e).flags) && (n = t.return), (e = t.return);
            } while (e);
          }
          return 3 === t.tag ? n : null;
        }
        function s(e) {
          if (13 === e.tag) {
            var t = e.memoizedState;
            if (
              (null === t &&
                null !== (e = e.alternate) &&
                (t = e.memoizedState),
              null !== t)
            )
              return t.dehydrated;
          }
          return null;
        }
        function c(e) {
          if (31 === e.tag) {
            var t = e.memoizedState;
            if (
              (null === t &&
                null !== (e = e.alternate) &&
                (t = e.memoizedState),
              null !== t)
            )
              return t.dehydrated;
          }
          return null;
        }
        function d(e) {
          if (a(e) !== e) throw Error(i(188));
        }
        function f(e) {
          var t = e.tag;
          if (5 === t || 26 === t || 27 === t || 6 === t) return e;
          for (e = e.child; null !== e; ) {
            if (null !== (t = f(e))) return t;
            e = e.sibling;
          }
          return null;
        }
        var p = Object.assign,
          h = Symbol.for("react.element"),
          D = Symbol.for("react.transitional.element"),
          m = Symbol.for("react.portal"),
          g = Symbol.for("react.fragment"),
          y = Symbol.for("react.strict_mode"),
          v = Symbol.for("react.profiler"),
          F = Symbol.for("react.consumer"),
          C = Symbol.for("react.context"),
          E = Symbol.for("react.forward_ref"),
          b = Symbol.for("react.suspense"),
          A = Symbol.for("react.suspense_list"),
          w = Symbol.for("react.memo"),
          k = Symbol.for("react.lazy");
        Symbol.for("react.scope");
        var x = Symbol.for("react.activity");
        Symbol.for("react.legacy_hidden"), Symbol.for("react.tracing_marker");
        var S = Symbol.for("react.memo_cache_sentinel");
        Symbol.for("react.view_transition");
        var B = Symbol.iterator;
        function _(e) {
          return null === e || "object" !== typeof e
            ? null
            : "function" === typeof (e = (B && e[B]) || e["@@iterator"])
            ? e
            : null;
        }
        var P = Symbol.for("react.client.reference");
        function T(e) {
          if (null == e) return null;
          if ("function" === typeof e)
            return e.$$typeof === P ? null : e.displayName || e.name || null;
          if ("string" === typeof e) return e;
          switch (e) {
            case g:
              return "Fragment";
            case v:
              return "Profiler";
            case y:
              return "StrictMode";
            case b:
              return "Suspense";
            case A:
              return "SuspenseList";
            case x:
              return "Activity";
          }
          if ("object" === typeof e)
            switch (e.$$typeof) {
              case m:
                return "Portal";
              case C:
                return e.displayName || "Context";
              case F:
                return (e._context.displayName || "Context") + ".Consumer";
              case E:
                var t = e.render;
                return (
                  (e = e.displayName) ||
                    (e =
                      "" !== (e = t.displayName || t.name || "")
                        ? "ForwardRef(" + e + ")"
                        : "ForwardRef"),
                  e
                );
              case w:
                return null !== (t = e.displayName || null)
                  ? t
                  : T(e.type) || "Memo";
              case k:
                (t = e._payload), (e = e._init);
                try {
                  return T(e(t));
                } catch (n) {}
            }
          return null;
        }
        var O = Array.isArray,
          I = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
          N = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
          L = { pending: !1, data: null, method: null, action: null },
          R = [],
          z = -1;
        function M(e) {
          return { current: e };
        }
        function j(e) {
          0 > z || ((e.current = R[z]), (R[z] = null), z--);
        }
        function U(e, t) {
          z++, (R[z] = e.current), (e.current = t);
        }
        var H,
          q,
          V = M(null),
          W = M(null),
          $ = M(null),
          Q = M(null);
        function K(e, t) {
          switch ((U($, t), U(W, e), U(V, null), t.nodeType)) {
            case 9:
            case 11:
              e = (e = t.documentElement) && (e = e.namespaceURI) ? gd(e) : 0;
              break;
            default:
              if (((e = t.tagName), (t = t.namespaceURI)))
                e = yd((t = gd(t)), e);
              else
                switch (e) {
                  case "svg":
                    e = 1;
                    break;
                  case "math":
                    e = 2;
                    break;
                  default:
                    e = 0;
                }
          }
          j(V), U(V, e);
        }
        function X() {
          j(V), j(W), j($);
        }
        function Y(e) {
          null !== e.memoizedState && U(Q, e);
          var t = V.current,
            n = yd(t, e.type);
          t !== n && (U(W, e), U(V, n));
        }
        function J(e) {
          W.current === e && (j(V), j(W)),
            Q.current === e && (j(Q), (df._currentValue = L));
        }
        function G(e) {
          if (void 0 === H)
            try {
              throw Error();
            } catch (n) {
              var t = n.stack.trim().match(/\n( *(at )?)/);
              (H = (t && t[1]) || ""),
                (q =
                  -1 < n.stack.indexOf("\n    at")
                    ? " (<anonymous>)"
                    : -1 < n.stack.indexOf("@")
                    ? "@unknown:0:0"
                    : "");
            }
          return "\n" + H + e + q;
        }
        var Z = !1;
        function ee(e, t) {
          if (!e || Z) return "";
          Z = !0;
          var n = Error.prepareStackTrace;
          Error.prepareStackTrace = void 0;
          try {
            var u = {
              DetermineComponentFrameRoot: function () {
                try {
                  if (t) {
                    var n = function () {
                      throw Error();
                    };
                    if (
                      (Object.defineProperty(n.prototype, "props", {
                        set: function () {
                          throw Error();
                        },
                      }),
                      "object" === typeof Reflect && Reflect.construct)
                    ) {
                      try {
                        Reflect.construct(n, []);
                      } catch (r) {
                        var u = r;
                      }
                      Reflect.construct(e, [], n);
                    } else {
                      try {
                        n.call();
                      } catch (o) {
                        u = o;
                      }
                      e.call(n.prototype);
                    }
                  } else {
                    try {
                      throw Error();
                    } catch (i) {
                      u = i;
                    }
                    (n = e()) &&
                      "function" === typeof n.catch &&
                      n.catch(function () {});
                  }
                } catch (l) {
                  if (l && u && "string" === typeof l.stack)
                    return [l.stack, u.stack];
                }
                return [null, null];
              },
            };
            u.DetermineComponentFrameRoot.displayName =
              "DetermineComponentFrameRoot";
            var r = Object.getOwnPropertyDescriptor(
              u.DetermineComponentFrameRoot,
              "name"
            );
            r &&
              r.configurable &&
              Object.defineProperty(u.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot",
              });
            var o = u.DetermineComponentFrameRoot(),
              i = o[0],
              l = o[1];
            if (i && l) {
              var a = i.split("\n"),
                s = l.split("\n");
              for (
                r = u = 0;
                u < a.length && !a[u].includes("DetermineComponentFrameRoot");

              )
                u++;
              for (
                ;
                r < s.length && !s[r].includes("DetermineComponentFrameRoot");

              )
                r++;
              if (u === a.length || r === s.length)
                for (
                  u = a.length - 1, r = s.length - 1;
                  1 <= u && 0 <= r && a[u] !== s[r];

                )
                  r--;
              for (; 1 <= u && 0 <= r; u--, r--)
                if (a[u] !== s[r]) {
                  if (1 !== u || 1 !== r)
                    do {
                      if ((u--, 0 > --r || a[u] !== s[r])) {
                        var c = "\n" + a[u].replace(" at new ", " at ");
                        return (
                          e.displayName &&
                            c.includes("<anonymous>") &&
                            (c = c.replace("<anonymous>", e.displayName)),
                          c
                        );
                      }
                    } while (1 <= u && 0 <= r);
                  break;
                }
            }
          } finally {
            (Z = !1), (Error.prepareStackTrace = n);
          }
          return (n = e ? e.displayName || e.name : "") ? G(n) : "";
        }
        function te(e, t) {
          switch (e.tag) {
            case 26:
            case 27:
            case 5:
              return G(e.type);
            case 16:
              return G("Lazy");
            case 13:
              return e.child !== t && null !== t
                ? G("Suspense Fallback")
                : G("Suspense");
            case 19:
              return G("SuspenseList");
            case 0:
            case 15:
              return ee(e.type, !1);
            case 11:
              return ee(e.type.render, !1);
            case 1:
              return ee(e.type, !0);
            case 31:
              return G("Activity");
            default:
              return "";
          }
        }
        function ne(e) {
          try {
            var t = "",
              n = null;
            do {
              (t += te(e, n)), (n = e), (e = e.return);
            } while (e);
            return t;
          } catch (u) {
            return "\nError generating stack: " + u.message + "\n" + u.stack;
          }
        }
        var ue = Object.prototype.hasOwnProperty,
          re = u.unstable_scheduleCallback,
          oe = u.unstable_cancelCallback,
          ie = u.unstable_shouldYield,
          le = u.unstable_requestPaint,
          ae = u.unstable_now,
          se = u.unstable_getCurrentPriorityLevel,
          ce = u.unstable_ImmediatePriority,
          de = u.unstable_UserBlockingPriority,
          fe = u.unstable_NormalPriority,
          pe = u.unstable_LowPriority,
          he = u.unstable_IdlePriority,
          De = u.log,
          me = u.unstable_setDisableYieldValue,
          ge = null,
          ye = null;
        function ve(e) {
          if (
            ("function" === typeof De && me(e),
            ye && "function" === typeof ye.setStrictMode)
          )
            try {
              ye.setStrictMode(ge, e);
            } catch (t) {}
        }
        var Fe = Math.clz32
            ? Math.clz32
            : function (e) {
                return 0 === (e >>>= 0) ? 32 : (31 - ((Ce(e) / Ee) | 0)) | 0;
              },
          Ce = Math.log,
          Ee = Math.LN2;
        var be = 256,
          Ae = 262144,
          we = 4194304;
        function ke(e) {
          var t = 42 & e;
          if (0 !== t) return t;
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
              return 64;
            case 128:
              return 128;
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
              return 261888 & e;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
              return 3932160 & e;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
              return 62914560 & e;
            case 67108864:
              return 67108864;
            case 134217728:
              return 134217728;
            case 268435456:
              return 268435456;
            case 536870912:
              return 536870912;
            case 1073741824:
              return 0;
            default:
              return e;
          }
        }
        function xe(e, t, n) {
          var u = e.pendingLanes;
          if (0 === u) return 0;
          var r = 0,
            o = e.suspendedLanes,
            i = e.pingedLanes;
          e = e.warmLanes;
          var l = 134217727 & u;
          return (
            0 !== l
              ? 0 !== (u = l & ~o)
                ? (r = ke(u))
                : 0 !== (i &= l)
                ? (r = ke(i))
                : n || (0 !== (n = l & ~e) && (r = ke(n)))
              : 0 !== (l = u & ~o)
              ? (r = ke(l))
              : 0 !== i
              ? (r = ke(i))
              : n || (0 !== (n = u & ~e) && (r = ke(n))),
            0 === r
              ? 0
              : 0 !== t &&
                t !== r &&
                0 === (t & o) &&
                ((o = r & -r) >= (n = t & -t) ||
                  (32 === o && 0 !== (4194048 & n)))
              ? t
              : r
          );
        }
        function Se(e, t) {
          return (
            0 === (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t)
          );
        }
        function Be(e, t) {
          switch (e) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
              return t + 250;
            case 16:
            case 32:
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
            default:
              return -1;
          }
        }
        function _e() {
          var e = we;
          return 0 === (62914560 & (we <<= 1)) && (we = 4194304), e;
        }
        function Pe(e) {
          for (var t = [], n = 0; 31 > n; n++) t.push(e);
          return t;
        }
        function Te(e, t) {
          (e.pendingLanes |= t),
            268435456 !== t &&
              ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0));
        }
        function Oe(e, t, n) {
          (e.pendingLanes |= t), (e.suspendedLanes &= ~t);
          var u = 31 - Fe(t);
          (e.entangledLanes |= t),
            (e.entanglements[u] =
              1073741824 | e.entanglements[u] | (261930 & n));
        }
        function Ie(e, t) {
          var n = (e.entangledLanes |= t);
          for (e = e.entanglements; n; ) {
            var u = 31 - Fe(n),
              r = 1 << u;
            (r & t) | (e[u] & t) && (e[u] |= t), (n &= ~r);
          }
        }
        function Ne(e, t) {
          var n = t & -t;
          return 0 !==
            ((n = 0 !== (42 & n) ? 1 : Le(n)) & (e.suspendedLanes | t))
            ? 0
            : n;
        }
        function Le(e) {
          switch (e) {
            case 2:
              e = 1;
              break;
            case 8:
              e = 4;
              break;
            case 32:
              e = 16;
              break;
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
              e = 128;
              break;
            case 268435456:
              e = 134217728;
              break;
            default:
              e = 0;
          }
          return e;
        }
        function Re(e) {
          return 2 < (e &= -e)
            ? 8 < e
              ? 0 !== (134217727 & e)
                ? 32
                : 268435456
              : 8
            : 2;
        }
        function ze() {
          var e = N.p;
          return 0 !== e ? e : void 0 === (e = window.event) ? 32 : xf(e.type);
        }
        function Me(e, t) {
          var n = N.p;
          try {
            return (N.p = e), t();
          } finally {
            N.p = n;
          }
        }
        var je = Math.random().toString(36).slice(2),
          Ue = "__reactFiber$" + je,
          He = "__reactProps$" + je,
          qe = "__reactContainer$" + je,
          Ve = "__reactEvents$" + je,
          We = "__reactListeners$" + je,
          $e = "__reactHandles$" + je,
          Qe = "__reactResources$" + je,
          Ke = "__reactMarker$" + je;
        function Xe(e) {
          delete e[Ue], delete e[He], delete e[Ve], delete e[We], delete e[$e];
        }
        function Ye(e) {
          var t = e[Ue];
          if (t) return t;
          for (var n = e.parentNode; n; ) {
            if ((t = n[qe] || n[Ue])) {
              if (
                ((n = t.alternate),
                null !== t.child || (null !== n && null !== n.child))
              )
                for (e = Ld(e); null !== e; ) {
                  if ((n = e[Ue])) return n;
                  e = Ld(e);
                }
              return t;
            }
            n = (e = n).parentNode;
          }
          return null;
        }
        function Je(e) {
          if ((e = e[Ue] || e[qe])) {
            var t = e.tag;
            if (
              5 === t ||
              6 === t ||
              13 === t ||
              31 === t ||
              26 === t ||
              27 === t ||
              3 === t
            )
              return e;
          }
          return null;
        }
        function Ge(e) {
          var t = e.tag;
          if (5 === t || 26 === t || 27 === t || 6 === t) return e.stateNode;
          throw Error(i(33));
        }
        function Ze(e) {
          var t = e[Qe];
          return (
            t ||
              (t = e[Qe] =
                { hoistableStyles: new Map(), hoistableScripts: new Map() }),
            t
          );
        }
        function et(e) {
          e[Ke] = !0;
        }
        var tt = new Set(),
          nt = {};
        function ut(e, t) {
          rt(e, t), rt(e + "Capture", t);
        }
        function rt(e, t) {
          for (nt[e] = t, e = 0; e < t.length; e++) tt.add(t[e]);
        }
        var ot = RegExp(
            "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
          ),
          it = {},
          lt = {};
        function at(e, t, n) {
          if (
            ((r = t),
            ue.call(lt, r) ||
              (!ue.call(it, r) &&
                (ot.test(r) ? (lt[r] = !0) : ((it[r] = !0), 0))))
          )
            if (null === n) e.removeAttribute(t);
            else {
              switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                  return void e.removeAttribute(t);
                case "boolean":
                  var u = t.toLowerCase().slice(0, 5);
                  if ("data-" !== u && "aria-" !== u)
                    return void e.removeAttribute(t);
              }
              e.setAttribute(t, "" + n);
            }
          var r;
        }
        function st(e, t, n) {
          if (null === n) e.removeAttribute(t);
          else {
            switch (typeof n) {
              case "undefined":
              case "function":
              case "symbol":
              case "boolean":
                return void e.removeAttribute(t);
            }
            e.setAttribute(t, "" + n);
          }
        }
        function ct(e, t, n, u) {
          if (null === u) e.removeAttribute(n);
          else {
            switch (typeof u) {
              case "undefined":
              case "function":
              case "symbol":
              case "boolean":
                return void e.removeAttribute(n);
            }
            e.setAttributeNS(t, n, "" + u);
          }
        }
        function dt(e) {
          switch (typeof e) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
            case "object":
              return e;
            default:
              return "";
          }
        }
        function ft(e) {
          var t = e.type;
          return (
            (e = e.nodeName) &&
            "input" === e.toLowerCase() &&
            ("checkbox" === t || "radio" === t)
          );
        }
        function pt(e) {
          if (!e._valueTracker) {
            var t = ft(e) ? "checked" : "value";
            e._valueTracker = (function (e, t, n) {
              var u = Object.getOwnPropertyDescriptor(
                e.constructor.prototype,
                t
              );
              if (
                !e.hasOwnProperty(t) &&
                "undefined" !== typeof u &&
                "function" === typeof u.get &&
                "function" === typeof u.set
              ) {
                var r = u.get,
                  o = u.set;
                return (
                  Object.defineProperty(e, t, {
                    configurable: !0,
                    get: function () {
                      return r.call(this);
                    },
                    set: function (e) {
                      (n = "" + e), o.call(this, e);
                    },
                  }),
                  Object.defineProperty(e, t, { enumerable: u.enumerable }),
                  {
                    getValue: function () {
                      return n;
                    },
                    setValue: function (e) {
                      n = "" + e;
                    },
                    stopTracking: function () {
                      (e._valueTracker = null), delete e[t];
                    },
                  }
                );
              }
            })(e, t, "" + e[t]);
          }
        }
        function ht(e) {
          if (!e) return !1;
          var t = e._valueTracker;
          if (!t) return !0;
          var n = t.getValue(),
            u = "";
          return (
            e && (u = ft(e) ? (e.checked ? "true" : "false") : e.value),
            (e = u) !== n && (t.setValue(e), !0)
          );
        }
        function Dt(e) {
          if (
            "undefined" ===
            typeof (e =
              e || ("undefined" !== typeof document ? document : void 0))
          )
            return null;
          try {
            return e.activeElement || e.body;
          } catch (t) {
            return e.body;
          }
        }
        var mt = /[\n"\\]/g;
        function gt(e) {
          return e.replace(mt, function (e) {
            return "\\" + e.charCodeAt(0).toString(16) + " ";
          });
        }
        function yt(e, t, n, u, r, o, i, l) {
          (e.name = ""),
            null != i &&
            "function" !== typeof i &&
            "symbol" !== typeof i &&
            "boolean" !== typeof i
              ? (e.type = i)
              : e.removeAttribute("type"),
            null != t
              ? "number" === i
                ? ((0 === t && "" === e.value) || e.value != t) &&
                  (e.value = "" + dt(t))
                : e.value !== "" + dt(t) && (e.value = "" + dt(t))
              : ("submit" !== i && "reset" !== i) || e.removeAttribute("value"),
            null != t
              ? Ft(e, i, dt(t))
              : null != n
              ? Ft(e, i, dt(n))
              : null != u && e.removeAttribute("value"),
            null == r && null != o && (e.defaultChecked = !!o),
            null != r &&
              (e.checked =
                r && "function" !== typeof r && "symbol" !== typeof r),
            null != l &&
            "function" !== typeof l &&
            "symbol" !== typeof l &&
            "boolean" !== typeof l
              ? (e.name = "" + dt(l))
              : e.removeAttribute("name");
        }
        function vt(e, t, n, u, r, o, i, l) {
          if (
            (null != o &&
              "function" !== typeof o &&
              "symbol" !== typeof o &&
              "boolean" !== typeof o &&
              (e.type = o),
            null != t || null != n)
          ) {
            if (
              !(
                ("submit" !== o && "reset" !== o) ||
                (void 0 !== t && null !== t)
              )
            )
              return void pt(e);
            (n = null != n ? "" + dt(n) : ""),
              (t = null != t ? "" + dt(t) : n),
              l || t === e.value || (e.value = t),
              (e.defaultValue = t);
          }
          (u =
            "function" !== typeof (u = null != u ? u : r) &&
            "symbol" !== typeof u &&
            !!u),
            (e.checked = l ? e.checked : !!u),
            (e.defaultChecked = !!u),
            null != i &&
              "function" !== typeof i &&
              "symbol" !== typeof i &&
              "boolean" !== typeof i &&
              (e.name = i),
            pt(e);
        }
        function Ft(e, t, n) {
          ("number" === t && Dt(e.ownerDocument) === e) ||
            e.defaultValue === "" + n ||
            (e.defaultValue = "" + n);
        }
        function Ct(e, t, n, u) {
          if (((e = e.options), t)) {
            t = {};
            for (var r = 0; r < n.length; r++) t["$" + n[r]] = !0;
            for (n = 0; n < e.length; n++)
              (r = t.hasOwnProperty("$" + e[n].value)),
                e[n].selected !== r && (e[n].selected = r),
                r && u && (e[n].defaultSelected = !0);
          } else {
            for (n = "" + dt(n), t = null, r = 0; r < e.length; r++) {
              if (e[r].value === n)
                return (
                  (e[r].selected = !0), void (u && (e[r].defaultSelected = !0))
                );
              null !== t || e[r].disabled || (t = e[r]);
            }
            null !== t && (t.selected = !0);
          }
        }
        function Et(e, t, n) {
          null == t ||
          ((t = "" + dt(t)) !== e.value && (e.value = t), null != n)
            ? (e.defaultValue = null != n ? "" + dt(n) : "")
            : e.defaultValue !== t && (e.defaultValue = t);
        }
        function bt(e, t, n, u) {
          if (null == t) {
            if (null != u) {
              if (null != n) throw Error(i(92));
              if (O(u)) {
                if (1 < u.length) throw Error(i(93));
                u = u[0];
              }
              n = u;
            }
            null == n && (n = ""), (t = n);
          }
          (n = dt(t)),
            (e.defaultValue = n),
            (u = e.textContent) === n &&
              "" !== u &&
              null !== u &&
              (e.value = u),
            pt(e);
        }
        function At(e, t) {
          if (t) {
            var n = e.firstChild;
            if (n && n === e.lastChild && 3 === n.nodeType)
              return void (n.nodeValue = t);
          }
          e.textContent = t;
        }
        var wt = new Set(
          "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
            " "
          )
        );
        function kt(e, t, n) {
          var u = 0 === t.indexOf("--");
          null == n || "boolean" === typeof n || "" === n
            ? u
              ? e.setProperty(t, "")
              : "float" === t
              ? (e.cssFloat = "")
              : (e[t] = "")
            : u
            ? e.setProperty(t, n)
            : "number" !== typeof n || 0 === n || wt.has(t)
            ? "float" === t
              ? (e.cssFloat = n)
              : (e[t] = ("" + n).trim())
            : (e[t] = n + "px");
        }
        function xt(e, t, n) {
          if (null != t && "object" !== typeof t) throw Error(i(62));
          if (((e = e.style), null != n)) {
            for (var u in n)
              !n.hasOwnProperty(u) ||
                (null != t && t.hasOwnProperty(u)) ||
                (0 === u.indexOf("--")
                  ? e.setProperty(u, "")
                  : "float" === u
                  ? (e.cssFloat = "")
                  : (e[u] = ""));
            for (var r in t)
              (u = t[r]), t.hasOwnProperty(r) && n[r] !== u && kt(e, r, u);
          } else for (var o in t) t.hasOwnProperty(o) && kt(e, o, t[o]);
        }
        function St(e) {
          if (-1 === e.indexOf("-")) return !1;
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
        var Bt = new Map([
            ["acceptCharset", "accept-charset"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
            ["crossOrigin", "crossorigin"],
            ["accentHeight", "accent-height"],
            ["alignmentBaseline", "alignment-baseline"],
            ["arabicForm", "arabic-form"],
            ["baselineShift", "baseline-shift"],
            ["capHeight", "cap-height"],
            ["clipPath", "clip-path"],
            ["clipRule", "clip-rule"],
            ["colorInterpolation", "color-interpolation"],
            ["colorInterpolationFilters", "color-interpolation-filters"],
            ["colorProfile", "color-profile"],
            ["colorRendering", "color-rendering"],
            ["dominantBaseline", "dominant-baseline"],
            ["enableBackground", "enable-background"],
            ["fillOpacity", "fill-opacity"],
            ["fillRule", "fill-rule"],
            ["floodColor", "flood-color"],
            ["floodOpacity", "flood-opacity"],
            ["fontFamily", "font-family"],
            ["fontSize", "font-size"],
            ["fontSizeAdjust", "font-size-adjust"],
            ["fontStretch", "font-stretch"],
            ["fontStyle", "font-style"],
            ["fontVariant", "font-variant"],
            ["fontWeight", "font-weight"],
            ["glyphName", "glyph-name"],
            ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
            ["glyphOrientationVertical", "glyph-orientation-vertical"],
            ["horizAdvX", "horiz-adv-x"],
            ["horizOriginX", "horiz-origin-x"],
            ["imageRendering", "image-rendering"],
            ["letterSpacing", "letter-spacing"],
            ["lightingColor", "lighting-color"],
            ["markerEnd", "marker-end"],
            ["markerMid", "marker-mid"],
            ["markerStart", "marker-start"],
            ["overlinePosition", "overline-position"],
            ["overlineThickness", "overline-thickness"],
            ["paintOrder", "paint-order"],
            ["panose-1", "panose-1"],
            ["pointerEvents", "pointer-events"],
            ["renderingIntent", "rendering-intent"],
            ["shapeRendering", "shape-rendering"],
            ["stopColor", "stop-color"],
            ["stopOpacity", "stop-opacity"],
            ["strikethroughPosition", "strikethrough-position"],
            ["strikethroughThickness", "strikethrough-thickness"],
            ["strokeDasharray", "stroke-dasharray"],
            ["strokeDashoffset", "stroke-dashoffset"],
            ["strokeLinecap", "stroke-linecap"],
            ["strokeLinejoin", "stroke-linejoin"],
            ["strokeMiterlimit", "stroke-miterlimit"],
            ["strokeOpacity", "stroke-opacity"],
            ["strokeWidth", "stroke-width"],
            ["textAnchor", "text-anchor"],
            ["textDecoration", "text-decoration"],
            ["textRendering", "text-rendering"],
            ["transformOrigin", "transform-origin"],
            ["underlinePosition", "underline-position"],
            ["underlineThickness", "underline-thickness"],
            ["unicodeBidi", "unicode-bidi"],
            ["unicodeRange", "unicode-range"],
            ["unitsPerEm", "units-per-em"],
            ["vAlphabetic", "v-alphabetic"],
            ["vHanging", "v-hanging"],
            ["vIdeographic", "v-ideographic"],
            ["vMathematical", "v-mathematical"],
            ["vectorEffect", "vector-effect"],
            ["vertAdvY", "vert-adv-y"],
            ["vertOriginX", "vert-origin-x"],
            ["vertOriginY", "vert-origin-y"],
            ["wordSpacing", "word-spacing"],
            ["writingMode", "writing-mode"],
            ["xmlnsXlink", "xmlns:xlink"],
            ["xHeight", "x-height"],
          ]),
          _t =
            /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
        function Pt(e) {
          return _t.test("" + e)
            ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
            : e;
        }
        function Tt() {}
        var Ot = null;
        function It(e) {
          return (
            (e = e.target || e.srcElement || window).correspondingUseElement &&
              (e = e.correspondingUseElement),
            3 === e.nodeType ? e.parentNode : e
          );
        }
        var Nt = null,
          Lt = null;
        function Rt(e) {
          var t = Je(e);
          if (t && (e = t.stateNode)) {
            var n = e[He] || null;
            e: switch (((e = t.stateNode), t.type)) {
              case "input":
                if (
                  (yt(
                    e,
                    n.value,
                    n.defaultValue,
                    n.defaultValue,
                    n.checked,
                    n.defaultChecked,
                    n.type,
                    n.name
                  ),
                  (t = n.name),
                  "radio" === n.type && null != t)
                ) {
                  for (n = e; n.parentNode; ) n = n.parentNode;
                  for (
                    n = n.querySelectorAll(
                      'input[name="' + gt("" + t) + '"][type="radio"]'
                    ),
                      t = 0;
                    t < n.length;
                    t++
                  ) {
                    var u = n[t];
                    if (u !== e && u.form === e.form) {
                      var r = u[He] || null;
                      if (!r) throw Error(i(90));
                      yt(
                        u,
                        r.value,
                        r.defaultValue,
                        r.defaultValue,
                        r.checked,
                        r.defaultChecked,
                        r.type,
                        r.name
                      );
                    }
                  }
                  for (t = 0; t < n.length; t++)
                    (u = n[t]).form === e.form && ht(u);
                }
                break e;
              case "textarea":
                Et(e, n.value, n.defaultValue);
                break e;
              case "select":
                null != (t = n.value) && Ct(e, !!n.multiple, t, !1);
            }
          }
        }
        var zt = !1;
        function Mt(e, t, n) {
          if (zt) return e(t, n);
          zt = !0;
          try {
            return e(t);
          } finally {
            if (
              ((zt = !1),
              (null !== Nt || null !== Lt) &&
                (Zs(), Nt && ((t = Nt), (e = Lt), (Lt = Nt = null), Rt(t), e)))
            )
              for (t = 0; t < e.length; t++) Rt(e[t]);
          }
        }
        function jt(e, t) {
          var n = e.stateNode;
          if (null === n) return null;
          var u = n[He] || null;
          if (null === u) return null;
          n = u[t];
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
              (u = !u.disabled) ||
                (u = !(
                  "button" === (e = e.type) ||
                  "input" === e ||
                  "select" === e ||
                  "textarea" === e
                )),
                (e = !u);
              break e;
            default:
              e = !1;
          }
          if (e) return null;
          if (n && "function" !== typeof n) throw Error(i(231, t, typeof n));
          return n;
        }
        var Ut = !(
            "undefined" === typeof window ||
            "undefined" === typeof window.document ||
            "undefined" === typeof window.document.createElement
          ),
          Ht = !1;
        if (Ut)
          try {
            var qt = {};
            Object.defineProperty(qt, "passive", {
              get: function () {
                Ht = !0;
              },
            }),
              window.addEventListener("test", qt, qt),
              window.removeEventListener("test", qt, qt);
          } catch (Gf) {
            Ht = !1;
          }
        var Vt = null,
          Wt = null,
          $t = null;
        function Qt() {
          if ($t) return $t;
          var e,
            t,
            n = Wt,
            u = n.length,
            r = "value" in Vt ? Vt.value : Vt.textContent,
            o = r.length;
          for (e = 0; e < u && n[e] === r[e]; e++);
          var i = u - e;
          for (t = 1; t <= i && n[u - t] === r[o - t]; t++);
          return ($t = r.slice(e, 1 < t ? 1 - t : void 0));
        }
        function Kt(e) {
          var t = e.keyCode;
          return (
            "charCode" in e
              ? 0 === (e = e.charCode) && 13 === t && (e = 13)
              : (e = t),
            10 === e && (e = 13),
            32 <= e || 13 === e ? e : 0
          );
        }
        function Xt() {
          return !0;
        }
        function Yt() {
          return !1;
        }
        function Jt(e) {
          function t(t, n, u, r, o) {
            for (var i in ((this._reactName = t),
            (this._targetInst = u),
            (this.type = n),
            (this.nativeEvent = r),
            (this.target = o),
            (this.currentTarget = null),
            e))
              e.hasOwnProperty(i) && ((t = e[i]), (this[i] = t ? t(r) : r[i]));
            return (
              (this.isDefaultPrevented = (
                null != r.defaultPrevented
                  ? r.defaultPrevented
                  : !1 === r.returnValue
              )
                ? Xt
                : Yt),
              (this.isPropagationStopped = Yt),
              this
            );
          }
          return (
            p(t.prototype, {
              preventDefault: function () {
                this.defaultPrevented = !0;
                var e = this.nativeEvent;
                e &&
                  (e.preventDefault
                    ? e.preventDefault()
                    : "unknown" !== typeof e.returnValue &&
                      (e.returnValue = !1),
                  (this.isDefaultPrevented = Xt));
              },
              stopPropagation: function () {
                var e = this.nativeEvent;
                e &&
                  (e.stopPropagation
                    ? e.stopPropagation()
                    : "unknown" !== typeof e.cancelBubble &&
                      (e.cancelBubble = !0),
                  (this.isPropagationStopped = Xt));
              },
              persist: function () {},
              isPersistent: Xt,
            }),
            t
          );
        }
        var Gt,
          Zt,
          en,
          tn = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function (e) {
              return e.timeStamp || Date.now();
            },
            defaultPrevented: 0,
            isTrusted: 0,
          },
          nn = Jt(tn),
          un = p({}, tn, { view: 0, detail: 0 }),
          rn = Jt(un),
          on = p({}, un, {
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
            getModifierState: gn,
            button: 0,
            buttons: 0,
            relatedTarget: function (e) {
              return void 0 === e.relatedTarget
                ? e.fromElement === e.srcElement
                  ? e.toElement
                  : e.fromElement
                : e.relatedTarget;
            },
            movementX: function (e) {
              return "movementX" in e
                ? e.movementX
                : (e !== en &&
                    (en && "mousemove" === e.type
                      ? ((Gt = e.screenX - en.screenX),
                        (Zt = e.screenY - en.screenY))
                      : (Zt = Gt = 0),
                    (en = e)),
                  Gt);
            },
            movementY: function (e) {
              return "movementY" in e ? e.movementY : Zt;
            },
          }),
          ln = Jt(on),
          an = Jt(p({}, on, { dataTransfer: 0 })),
          sn = Jt(p({}, un, { relatedTarget: 0 })),
          cn = Jt(
            p({}, tn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })
          ),
          dn = Jt(
            p({}, tn, {
              clipboardData: function (e) {
                return "clipboardData" in e
                  ? e.clipboardData
                  : window.clipboardData;
              },
            })
          ),
          fn = Jt(p({}, tn, { data: 0 })),
          pn = {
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
            MozPrintableKey: "Unidentified",
          },
          hn = {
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
            224: "Meta",
          },
          Dn = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey",
          };
        function mn(e) {
          var t = this.nativeEvent;
          return t.getModifierState
            ? t.getModifierState(e)
            : !!(e = Dn[e]) && !!t[e];
        }
        function gn() {
          return mn;
        }
        var yn = Jt(
            p({}, un, {
              key: function (e) {
                if (e.key) {
                  var t = pn[e.key] || e.key;
                  if ("Unidentified" !== t) return t;
                }
                return "keypress" === e.type
                  ? 13 === (e = Kt(e))
                    ? "Enter"
                    : String.fromCharCode(e)
                  : "keydown" === e.type || "keyup" === e.type
                  ? hn[e.keyCode] || "Unidentified"
                  : "";
              },
              code: 0,
              location: 0,
              ctrlKey: 0,
              shiftKey: 0,
              altKey: 0,
              metaKey: 0,
              repeat: 0,
              locale: 0,
              getModifierState: gn,
              charCode: function (e) {
                return "keypress" === e.type ? Kt(e) : 0;
              },
              keyCode: function (e) {
                return "keydown" === e.type || "keyup" === e.type
                  ? e.keyCode
                  : 0;
              },
              which: function (e) {
                return "keypress" === e.type
                  ? Kt(e)
                  : "keydown" === e.type || "keyup" === e.type
                  ? e.keyCode
                  : 0;
              },
            })
          ),
          vn = Jt(
            p({}, on, {
              pointerId: 0,
              width: 0,
              height: 0,
              pressure: 0,
              tangentialPressure: 0,
              tiltX: 0,
              tiltY: 0,
              twist: 0,
              pointerType: 0,
              isPrimary: 0,
            })
          ),
          Fn = Jt(
            p({}, un, {
              touches: 0,
              targetTouches: 0,
              changedTouches: 0,
              altKey: 0,
              metaKey: 0,
              ctrlKey: 0,
              shiftKey: 0,
              getModifierState: gn,
            })
          ),
          Cn = Jt(
            p({}, tn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })
          ),
          En = Jt(
            p({}, on, {
              deltaX: function (e) {
                return "deltaX" in e
                  ? e.deltaX
                  : "wheelDeltaX" in e
                  ? -e.wheelDeltaX
                  : 0;
              },
              deltaY: function (e) {
                return "deltaY" in e
                  ? e.deltaY
                  : "wheelDeltaY" in e
                  ? -e.wheelDeltaY
                  : "wheelDelta" in e
                  ? -e.wheelDelta
                  : 0;
              },
              deltaZ: 0,
              deltaMode: 0,
            })
          ),
          bn = Jt(p({}, tn, { newState: 0, oldState: 0 })),
          An = [9, 13, 27, 32],
          wn = Ut && "CompositionEvent" in window,
          kn = null;
        Ut && "documentMode" in document && (kn = document.documentMode);
        var xn = Ut && "TextEvent" in window && !kn,
          Sn = Ut && (!wn || (kn && 8 < kn && 11 >= kn)),
          Bn = String.fromCharCode(32),
          _n = !1;
        function Pn(e, t) {
          switch (e) {
            case "keyup":
              return -1 !== An.indexOf(t.keyCode);
            case "keydown":
              return 229 !== t.keyCode;
            case "keypress":
            case "mousedown":
            case "focusout":
              return !0;
            default:
              return !1;
          }
        }
        function Tn(e) {
          return "object" === typeof (e = e.detail) && "data" in e
            ? e.data
            : null;
        }
        var On = !1;
        var In = {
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
          week: !0,
        };
        function Nn(e) {
          var t = e && e.nodeName && e.nodeName.toLowerCase();
          return "input" === t ? !!In[e.type] : "textarea" === t;
        }
        function Ln(e, t, n, u) {
          Nt ? (Lt ? Lt.push(u) : (Lt = [u])) : (Nt = u),
            0 < (t = ud(t, "onChange")).length &&
              ((n = new nn("onChange", "change", null, n, u)),
              e.push({ event: n, listeners: t }));
        }
        var Rn = null,
          zn = null;
        function Mn(e) {
          Xc(e, 0);
        }
        function jn(e) {
          if (ht(Ge(e))) return e;
        }
        function Un(e, t) {
          if ("change" === e) return t;
        }
        var Hn = !1;
        if (Ut) {
          var qn;
          if (Ut) {
            var Vn = "oninput" in document;
            if (!Vn) {
              var Wn = document.createElement("div");
              Wn.setAttribute("oninput", "return;"),
                (Vn = "function" === typeof Wn.oninput);
            }
            qn = Vn;
          } else qn = !1;
          Hn = qn && (!document.documentMode || 9 < document.documentMode);
        }
        function $n() {
          Rn && (Rn.detachEvent("onpropertychange", Qn), (zn = Rn = null));
        }
        function Qn(e) {
          if ("value" === e.propertyName && jn(zn)) {
            var t = [];
            Ln(t, zn, e, It(e)), Mt(Mn, t);
          }
        }
        function Kn(e, t, n) {
          "focusin" === e
            ? ($n(), (zn = n), (Rn = t).attachEvent("onpropertychange", Qn))
            : "focusout" === e && $n();
        }
        function Xn(e) {
          if ("selectionchange" === e || "keyup" === e || "keydown" === e)
            return jn(zn);
        }
        function Yn(e, t) {
          if ("click" === e) return jn(t);
        }
        function Jn(e, t) {
          if ("input" === e || "change" === e) return jn(t);
        }
        var Gn =
          "function" === typeof Object.is
            ? Object.is
            : function (e, t) {
                return (
                  (e === t && (0 !== e || 1 / e === 1 / t)) ||
                  (e !== e && t !== t)
                );
              };
        function Zn(e, t) {
          if (Gn(e, t)) return !0;
          if (
            "object" !== typeof e ||
            null === e ||
            "object" !== typeof t ||
            null === t
          )
            return !1;
          var n = Object.keys(e),
            u = Object.keys(t);
          if (n.length !== u.length) return !1;
          for (u = 0; u < n.length; u++) {
            var r = n[u];
            if (!ue.call(t, r) || !Gn(e[r], t[r])) return !1;
          }
          return !0;
        }
        function eu(e) {
          for (; e && e.firstChild; ) e = e.firstChild;
          return e;
        }
        function tu(e, t) {
          var n,
            u = eu(e);
          for (e = 0; u; ) {
            if (3 === u.nodeType) {
              if (((n = e + u.textContent.length), e <= t && n >= t))
                return { node: u, offset: t - e };
              e = n;
            }
            e: {
              for (; u; ) {
                if (u.nextSibling) {
                  u = u.nextSibling;
                  break e;
                }
                u = u.parentNode;
              }
              u = void 0;
            }
            u = eu(u);
          }
        }
        function nu(e, t) {
          return (
            !(!e || !t) &&
            (e === t ||
              ((!e || 3 !== e.nodeType) &&
                (t && 3 === t.nodeType
                  ? nu(e, t.parentNode)
                  : "contains" in e
                  ? e.contains(t)
                  : !!e.compareDocumentPosition &&
                    !!(16 & e.compareDocumentPosition(t)))))
          );
        }
        function uu(e) {
          for (
            var t = Dt(
              (e =
                null != e &&
                null != e.ownerDocument &&
                null != e.ownerDocument.defaultView
                  ? e.ownerDocument.defaultView
                  : window).document
            );
            t instanceof e.HTMLIFrameElement;

          ) {
            try {
              var n = "string" === typeof t.contentWindow.location.href;
            } catch (u) {
              n = !1;
            }
            if (!n) break;
            t = Dt((e = t.contentWindow).document);
          }
          return t;
        }
        function ru(e) {
          var t = e && e.nodeName && e.nodeName.toLowerCase();
          return (
            t &&
            (("input" === t &&
              ("text" === e.type ||
                "search" === e.type ||
                "tel" === e.type ||
                "url" === e.type ||
                "password" === e.type)) ||
              "textarea" === t ||
              "true" === e.contentEditable)
          );
        }
        var ou =
            Ut && "documentMode" in document && 11 >= document.documentMode,
          iu = null,
          lu = null,
          au = null,
          su = !1;
        function cu(e, t, n) {
          var u =
            n.window === n
              ? n.document
              : 9 === n.nodeType
              ? n
              : n.ownerDocument;
          su ||
            null == iu ||
            iu !== Dt(u) ||
            ("selectionStart" in (u = iu) && ru(u)
              ? (u = { start: u.selectionStart, end: u.selectionEnd })
              : (u = {
                  anchorNode: (u = (
                    (u.ownerDocument && u.ownerDocument.defaultView) ||
                    window
                  ).getSelection()).anchorNode,
                  anchorOffset: u.anchorOffset,
                  focusNode: u.focusNode,
                  focusOffset: u.focusOffset,
                }),
            (au && Zn(au, u)) ||
              ((au = u),
              0 < (u = ud(lu, "onSelect")).length &&
                ((t = new nn("onSelect", "select", null, t, n)),
                e.push({ event: t, listeners: u }),
                (t.target = iu))));
        }
        function du(e, t) {
          var n = {};
          return (
            (n[e.toLowerCase()] = t.toLowerCase()),
            (n["Webkit" + e] = "webkit" + t),
            (n["Moz" + e] = "moz" + t),
            n
          );
        }
        var fu = {
            animationend: du("Animation", "AnimationEnd"),
            animationiteration: du("Animation", "AnimationIteration"),
            animationstart: du("Animation", "AnimationStart"),
            transitionrun: du("Transition", "TransitionRun"),
            transitionstart: du("Transition", "TransitionStart"),
            transitioncancel: du("Transition", "TransitionCancel"),
            transitionend: du("Transition", "TransitionEnd"),
          },
          pu = {},
          hu = {};
        function Du(e) {
          if (pu[e]) return pu[e];
          if (!fu[e]) return e;
          var t,
            n = fu[e];
          for (t in n)
            if (n.hasOwnProperty(t) && t in hu) return (pu[e] = n[t]);
          return e;
        }
        Ut &&
          ((hu = document.createElement("div").style),
          "AnimationEvent" in window ||
            (delete fu.animationend.animation,
            delete fu.animationiteration.animation,
            delete fu.animationstart.animation),
          "TransitionEvent" in window || delete fu.transitionend.transition);
        var mu = Du("animationend"),
          gu = Du("animationiteration"),
          yu = Du("animationstart"),
          vu = Du("transitionrun"),
          Fu = Du("transitionstart"),
          Cu = Du("transitioncancel"),
          Eu = Du("transitionend"),
          bu = new Map(),
          Au =
            "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
              " "
            );
        function wu(e, t) {
          bu.set(e, t), ut(t, [e]);
        }
        Au.push("scrollEnd");
        var ku =
            "function" === typeof reportError
              ? reportError
              : function (e) {
                  if (
                    "object" === typeof window &&
                    "function" === typeof window.ErrorEvent
                  ) {
                    var t = new window.ErrorEvent("error", {
                      bubbles: !0,
                      cancelable: !0,
                      message:
                        "object" === typeof e &&
                        null !== e &&
                        "string" === typeof e.message
                          ? String(e.message)
                          : String(e),
                      error: e,
                    });
                    if (!window.dispatchEvent(t)) return;
                  } else if (
                    "object" === typeof process &&
                    "function" === typeof process.emit
                  )
                    return void process.emit("uncaughtException", e);
                  console.error(e);
                },
          xu = [],
          Su = 0,
          Bu = 0;
        function _u() {
          for (var e = Su, t = (Bu = Su = 0); t < e; ) {
            var n = xu[t];
            xu[t++] = null;
            var u = xu[t];
            xu[t++] = null;
            var r = xu[t];
            xu[t++] = null;
            var o = xu[t];
            if (((xu[t++] = null), null !== u && null !== r)) {
              var i = u.pending;
              null === i ? (r.next = r) : ((r.next = i.next), (i.next = r)),
                (u.pending = r);
            }
            0 !== o && Iu(n, r, o);
          }
        }
        function Pu(e, t, n, u) {
          (xu[Su++] = e),
            (xu[Su++] = t),
            (xu[Su++] = n),
            (xu[Su++] = u),
            (Bu |= u),
            (e.lanes |= u),
            null !== (e = e.alternate) && (e.lanes |= u);
        }
        function Tu(e, t, n, u) {
          return Pu(e, t, n, u), Nu(e);
        }
        function Ou(e, t) {
          return Pu(e, null, null, t), Nu(e);
        }
        function Iu(e, t, n) {
          e.lanes |= n;
          var u = e.alternate;
          null !== u && (u.lanes |= n);
          for (var r = !1, o = e.return; null !== o; )
            (o.childLanes |= n),
              null !== (u = o.alternate) && (u.childLanes |= n),
              22 === o.tag &&
                (null === (e = o.stateNode) || 1 & e._visibility || (r = !0)),
              (e = o),
              (o = o.return);
          return 3 === e.tag
            ? ((o = e.stateNode),
              r &&
                null !== t &&
                ((r = 31 - Fe(n)),
                null === (u = (e = o.hiddenUpdates)[r])
                  ? (e[r] = [t])
                  : u.push(t),
                (t.lane = 536870912 | n)),
              o)
            : null;
        }
        function Nu(e) {
          if (50 < Vs) throw ((Vs = 0), (Ws = null), Error(i(185)));
          for (var t = e.return; null !== t; ) t = (e = t).return;
          return 3 === e.tag ? e.stateNode : null;
        }
        var Lu = {};
        function Ru(e, t, n, u) {
          (this.tag = e),
            (this.key = n),
            (this.sibling =
              this.child =
              this.return =
              this.stateNode =
              this.type =
              this.elementType =
                null),
            (this.index = 0),
            (this.refCleanup = this.ref = null),
            (this.pendingProps = t),
            (this.dependencies =
              this.memoizedState =
              this.updateQueue =
              this.memoizedProps =
                null),
            (this.mode = u),
            (this.subtreeFlags = this.flags = 0),
            (this.deletions = null),
            (this.childLanes = this.lanes = 0),
            (this.alternate = null);
        }
        function zu(e, t, n, u) {
          return new Ru(e, t, n, u);
        }
        function Mu(e) {
          return !(!(e = e.prototype) || !e.isReactComponent);
        }
        function ju(e, t) {
          var n = e.alternate;
          return (
            null === n
              ? (((n = zu(e.tag, t, e.key, e.mode)).elementType =
                  e.elementType),
                (n.type = e.type),
                (n.stateNode = e.stateNode),
                (n.alternate = e),
                (e.alternate = n))
              : ((n.pendingProps = t),
                (n.type = e.type),
                (n.flags = 0),
                (n.subtreeFlags = 0),
                (n.deletions = null)),
            (n.flags = 65011712 & e.flags),
            (n.childLanes = e.childLanes),
            (n.lanes = e.lanes),
            (n.child = e.child),
            (n.memoizedProps = e.memoizedProps),
            (n.memoizedState = e.memoizedState),
            (n.updateQueue = e.updateQueue),
            (t = e.dependencies),
            (n.dependencies =
              null === t
                ? null
                : { lanes: t.lanes, firstContext: t.firstContext }),
            (n.sibling = e.sibling),
            (n.index = e.index),
            (n.ref = e.ref),
            (n.refCleanup = e.refCleanup),
            n
          );
        }
        function Uu(e, t) {
          e.flags &= 65011714;
          var n = e.alternate;
          return (
            null === n
              ? ((e.childLanes = 0),
                (e.lanes = t),
                (e.child = null),
                (e.subtreeFlags = 0),
                (e.memoizedProps = null),
                (e.memoizedState = null),
                (e.updateQueue = null),
                (e.dependencies = null),
                (e.stateNode = null))
              : ((e.childLanes = n.childLanes),
                (e.lanes = n.lanes),
                (e.child = n.child),
                (e.subtreeFlags = 0),
                (e.deletions = null),
                (e.memoizedProps = n.memoizedProps),
                (e.memoizedState = n.memoizedState),
                (e.updateQueue = n.updateQueue),
                (e.type = n.type),
                (t = n.dependencies),
                (e.dependencies =
                  null === t
                    ? null
                    : { lanes: t.lanes, firstContext: t.firstContext })),
            e
          );
        }
        function Hu(e, t, n, u, r, o) {
          var l = 0;
          if (((u = e), "function" === typeof e)) Mu(e) && (l = 1);
          else if ("string" === typeof e)
            l = (function (e, t, n) {
              if (1 === n || null != t.itemProp) return !1;
              switch (e) {
                case "meta":
                case "title":
                  return !0;
                case "style":
                  if (
                    "string" !== typeof t.precedence ||
                    "string" !== typeof t.href ||
                    "" === t.href
                  )
                    break;
                  return !0;
                case "link":
                  if (
                    "string" !== typeof t.rel ||
                    "string" !== typeof t.href ||
                    "" === t.href ||
                    t.onLoad ||
                    t.onError
                  )
                    break;
                  return (
                    "stylesheet" !== t.rel ||
                    ((e = t.disabled),
                    "string" === typeof t.precedence && null == e)
                  );
                case "script":
                  if (
                    t.async &&
                    "function" !== typeof t.async &&
                    "symbol" !== typeof t.async &&
                    !t.onLoad &&
                    !t.onError &&
                    t.src &&
                    "string" === typeof t.src
                  )
                    return !0;
              }
              return !1;
            })(e, n, V.current)
              ? 26
              : "html" === e || "head" === e || "body" === e
              ? 27
              : 5;
          else
            e: switch (e) {
              case x:
                return (
                  ((e = zu(31, n, t, r)).elementType = x), (e.lanes = o), e
                );
              case g:
                return qu(n.children, r, o, t);
              case y:
                (l = 8), (r |= 24);
                break;
              case v:
                return (
                  ((e = zu(12, n, t, 2 | r)).elementType = v), (e.lanes = o), e
                );
              case b:
                return (
                  ((e = zu(13, n, t, r)).elementType = b), (e.lanes = o), e
                );
              case A:
                return (
                  ((e = zu(19, n, t, r)).elementType = A), (e.lanes = o), e
                );
              default:
                if ("object" === typeof e && null !== e)
                  switch (e.$$typeof) {
                    case C:
                      l = 10;
                      break e;
                    case F:
                      l = 9;
                      break e;
                    case E:
                      l = 11;
                      break e;
                    case w:
                      l = 14;
                      break e;
                    case k:
                      (l = 16), (u = null);
                      break e;
                  }
                (l = 29),
                  (n = Error(i(130, null === e ? "null" : typeof e, ""))),
                  (u = null);
            }
          return (
            ((t = zu(l, n, t, r)).elementType = e),
            (t.type = u),
            (t.lanes = o),
            t
          );
        }
        function qu(e, t, n, u) {
          return ((e = zu(7, e, u, t)).lanes = n), e;
        }
        function Vu(e, t, n) {
          return ((e = zu(6, e, null, t)).lanes = n), e;
        }
        function Wu(e) {
          var t = zu(18, null, null, 0);
          return (t.stateNode = e), t;
        }
        function $u(e, t, n) {
          return (
            ((t = zu(
              4,
              null !== e.children ? e.children : [],
              e.key,
              t
            )).lanes = n),
            (t.stateNode = {
              containerInfo: e.containerInfo,
              pendingChildren: null,
              implementation: e.implementation,
            }),
            t
          );
        }
        var Qu = new WeakMap();
        function Ku(e, t) {
          if ("object" === typeof e && null !== e) {
            var n = Qu.get(e);
            return void 0 !== n
              ? n
              : ((t = { value: e, source: t, stack: ne(t) }), Qu.set(e, t), t);
          }
          return { value: e, source: t, stack: ne(t) };
        }
        var Xu = [],
          Yu = 0,
          Ju = null,
          Gu = 0,
          Zu = [],
          er = 0,
          tr = null,
          nr = 1,
          ur = "";
        function rr(e, t) {
          (Xu[Yu++] = Gu), (Xu[Yu++] = Ju), (Ju = e), (Gu = t);
        }
        function or(e, t, n) {
          (Zu[er++] = nr), (Zu[er++] = ur), (Zu[er++] = tr), (tr = e);
          var u = nr;
          e = ur;
          var r = 32 - Fe(u) - 1;
          (u &= ~(1 << r)), (n += 1);
          var o = 32 - Fe(t) + r;
          if (30 < o) {
            var i = r - (r % 5);
            (o = (u & ((1 << i) - 1)).toString(32)),
              (u >>= i),
              (r -= i),
              (nr = (1 << (32 - Fe(t) + r)) | (n << r) | u),
              (ur = o + e);
          } else (nr = (1 << o) | (n << r) | u), (ur = e);
        }
        function ir(e) {
          null !== e.return && (rr(e, 1), or(e, 1, 0));
        }
        function lr(e) {
          for (; e === Ju; )
            (Ju = Xu[--Yu]), (Xu[Yu] = null), (Gu = Xu[--Yu]), (Xu[Yu] = null);
          for (; e === tr; )
            (tr = Zu[--er]),
              (Zu[er] = null),
              (ur = Zu[--er]),
              (Zu[er] = null),
              (nr = Zu[--er]),
              (Zu[er] = null);
        }
        function ar(e, t) {
          (Zu[er++] = nr),
            (Zu[er++] = ur),
            (Zu[er++] = tr),
            (nr = t.id),
            (ur = t.overflow),
            (tr = e);
        }
        var sr = null,
          cr = null,
          dr = !1,
          fr = null,
          pr = !1,
          hr = Error(i(519));
        function Dr(e) {
          throw (
            (Cr(
              Ku(
                Error(
                  i(
                    418,
                    1 < arguments.length &&
                      void 0 !== arguments[1] &&
                      arguments[1]
                      ? "text"
                      : "HTML",
                    ""
                  )
                ),
                e
              )
            ),
            hr)
          );
        }
        function mr(e) {
          var t = e.stateNode,
            n = e.type,
            u = e.memoizedProps;
          switch (((t[Ue] = e), (t[He] = u), n)) {
            case "dialog":
              Yc("cancel", t), Yc("close", t);
              break;
            case "iframe":
            case "object":
            case "embed":
              Yc("load", t);
              break;
            case "video":
            case "audio":
              for (n = 0; n < Qc.length; n++) Yc(Qc[n], t);
              break;
            case "source":
              Yc("error", t);
              break;
            case "img":
            case "image":
            case "link":
              Yc("error", t), Yc("load", t);
              break;
            case "details":
              Yc("toggle", t);
              break;
            case "input":
              Yc("invalid", t),
                vt(
                  t,
                  u.value,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name,
                  !0
                );
              break;
            case "select":
              Yc("invalid", t);
              break;
            case "textarea":
              Yc("invalid", t), bt(t, u.value, u.defaultValue, u.children);
          }
          ("string" !== typeof (n = u.children) &&
            "number" !== typeof n &&
            "bigint" !== typeof n) ||
          t.textContent === "" + n ||
          !0 === u.suppressHydrationWarning ||
          sd(t.textContent, n)
            ? (null != u.popover && (Yc("beforetoggle", t), Yc("toggle", t)),
              null != u.onScroll && Yc("scroll", t),
              null != u.onScrollEnd && Yc("scrollend", t),
              null != u.onClick && (t.onclick = Tt),
              (t = !0))
            : (t = !1),
            t || Dr(e, !0);
        }
        function gr(e) {
          for (sr = e.return; sr; )
            switch (sr.tag) {
              case 5:
              case 31:
              case 13:
                return void (pr = !1);
              case 27:
              case 3:
                return void (pr = !0);
              default:
                sr = sr.return;
            }
        }
        function yr(e) {
          if (e !== sr) return !1;
          if (!dr) return gr(e), (dr = !0), !1;
          var t,
            n = e.tag;
          if (
            ((t = 3 !== n && 27 !== n) &&
              ((t = 5 === n) &&
                (t =
                  !("form" !== (t = e.type) && "button" !== t) ||
                  vd(e.type, e.memoizedProps)),
              (t = !t)),
            t && cr && Dr(e),
            gr(e),
            13 === n)
          ) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
              throw Error(i(317));
            cr = Nd(e);
          } else if (31 === n) {
            if (!(e = null !== (e = e.memoizedState) ? e.dehydrated : null))
              throw Error(i(317));
            cr = Nd(e);
          } else
            27 === n
              ? ((n = cr),
                kd(e.type) ? ((e = Id), (Id = null), (cr = e)) : (cr = n))
              : (cr = sr ? Od(e.stateNode.nextSibling) : null);
          return !0;
        }
        function vr() {
          (cr = sr = null), (dr = !1);
        }
        function Fr() {
          var e = fr;
          return (
            null !== e &&
              (null === _s ? (_s = e) : _s.push.apply(_s, e), (fr = null)),
            e
          );
        }
        function Cr(e) {
          null === fr ? (fr = [e]) : fr.push(e);
        }
        var Er = M(null),
          br = null,
          Ar = null;
        function wr(e, t, n) {
          U(Er, t._currentValue), (t._currentValue = n);
        }
        function kr(e) {
          (e._currentValue = Er.current), j(Er);
        }
        function xr(e, t, n) {
          for (; null !== e; ) {
            var u = e.alternate;
            if (
              ((e.childLanes & t) !== t
                ? ((e.childLanes |= t), null !== u && (u.childLanes |= t))
                : null !== u && (u.childLanes & t) !== t && (u.childLanes |= t),
              e === n)
            )
              break;
            e = e.return;
          }
        }
        function Sr(e, t, n, u) {
          var r = e.child;
          for (null !== r && (r.return = e); null !== r; ) {
            var o = r.dependencies;
            if (null !== o) {
              var l = r.child;
              o = o.firstContext;
              e: for (; null !== o; ) {
                var a = o;
                o = r;
                for (var s = 0; s < t.length; s++)
                  if (a.context === t[s]) {
                    (o.lanes |= n),
                      null !== (a = o.alternate) && (a.lanes |= n),
                      xr(o.return, n, e),
                      u || (l = null);
                    break e;
                  }
                o = a.next;
              }
            } else if (18 === r.tag) {
              if (null === (l = r.return)) throw Error(i(341));
              (l.lanes |= n),
                null !== (o = l.alternate) && (o.lanes |= n),
                xr(l, n, e),
                (l = null);
            } else l = r.child;
            if (null !== l) l.return = r;
            else
              for (l = r; null !== l; ) {
                if (l === e) {
                  l = null;
                  break;
                }
                if (null !== (r = l.sibling)) {
                  (r.return = l.return), (l = r);
                  break;
                }
                l = l.return;
              }
            r = l;
          }
        }
        function Br(e, t, n, u) {
          e = null;
          for (var r = t, o = !1; null !== r; ) {
            if (!o)
              if (0 !== (524288 & r.flags)) o = !0;
              else if (0 !== (262144 & r.flags)) break;
            if (10 === r.tag) {
              var l = r.alternate;
              if (null === l) throw Error(i(387));
              if (null !== (l = l.memoizedProps)) {
                var a = r.type;
                Gn(r.pendingProps.value, l.value) ||
                  (null !== e ? e.push(a) : (e = [a]));
              }
            } else if (r === Q.current) {
              if (null === (l = r.alternate)) throw Error(i(387));
              l.memoizedState.memoizedState !== r.memoizedState.memoizedState &&
                (null !== e ? e.push(df) : (e = [df]));
            }
            r = r.return;
          }
          null !== e && Sr(t, e, n, u), (t.flags |= 262144);
        }
        function _r(e) {
          for (e = e.firstContext; null !== e; ) {
            if (!Gn(e.context._currentValue, e.memoizedValue)) return !0;
            e = e.next;
          }
          return !1;
        }
        function Pr(e) {
          (br = e),
            (Ar = null),
            null !== (e = e.dependencies) && (e.firstContext = null);
        }
        function Tr(e) {
          return Ir(br, e);
        }
        function Or(e, t) {
          return null === br && Pr(e), Ir(e, t);
        }
        function Ir(e, t) {
          var n = t._currentValue;
          if (
            ((t = { context: t, memoizedValue: n, next: null }), null === Ar)
          ) {
            if (null === e) throw Error(i(308));
            (Ar = t),
              (e.dependencies = { lanes: 0, firstContext: t }),
              (e.flags |= 524288);
          } else Ar = Ar.next = t;
          return n;
        }
        var Nr =
            "undefined" !== typeof AbortController
              ? AbortController
              : function () {
                  var e = [],
                    t = (this.signal = {
                      aborted: !1,
                      addEventListener: function (t, n) {
                        e.push(n);
                      },
                    });
                  this.abort = function () {
                    (t.aborted = !0),
                      e.forEach(function (e) {
                        return e();
                      });
                  };
                },
          Lr = u.unstable_scheduleCallback,
          Rr = u.unstable_NormalPriority,
          zr = {
            $$typeof: C,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0,
          };
        function Mr() {
          return { controller: new Nr(), data: new Map(), refCount: 0 };
        }
        function jr(e) {
          e.refCount--,
            0 === e.refCount &&
              Lr(Rr, function () {
                e.controller.abort();
              });
        }
        var Ur = null,
          Hr = 0,
          qr = 0,
          Vr = null;
        function Wr() {
          if (0 === --Hr && null !== Ur) {
            null !== Vr && (Vr.status = "fulfilled");
            var e = Ur;
            (Ur = null), (qr = 0), (Vr = null);
            for (var t = 0; t < e.length; t++) (0, e[t])();
          }
        }
        var $r = I.S;
        I.S = function (e, t) {
          (Os = ae()),
            "object" === typeof t &&
              null !== t &&
              "function" === typeof t.then &&
              (function (e, t) {
                if (null === Ur) {
                  var n = (Ur = []);
                  (Hr = 0),
                    (qr = Hc()),
                    (Vr = {
                      status: "pending",
                      value: void 0,
                      then: function (e) {
                        n.push(e);
                      },
                    });
                }
                Hr++, t.then(Wr, Wr);
              })(0, t),
            null !== $r && $r(e, t);
        };
        var Qr = M(null);
        function Kr() {
          var e = Qr.current;
          return null !== e ? e : hs.pooledCache;
        }
        function Xr(e, t) {
          U(Qr, null === t ? Qr.current : t.pool);
        }
        function Yr() {
          var e = Kr();
          return null === e ? null : { parent: zr._currentValue, pool: e };
        }
        var Jr = Error(i(460)),
          Gr = Error(i(474)),
          Zr = Error(i(542)),
          eo = { then: function () {} };
        function to(e) {
          return "fulfilled" === (e = e.status) || "rejected" === e;
        }
        function no(e, t, n) {
          switch (
            (void 0 === (n = e[n])
              ? e.push(t)
              : n !== t && (t.then(Tt, Tt), (t = n)),
            t.status)
          ) {
            case "fulfilled":
              return t.value;
            case "rejected":
              throw (io((e = t.reason)), e);
            default:
              if ("string" === typeof t.status) t.then(Tt, Tt);
              else {
                if (null !== (e = hs) && 100 < e.shellSuspendCounter)
                  throw Error(i(482));
                ((e = t).status = "pending"),
                  e.then(
                    function (e) {
                      if ("pending" === t.status) {
                        var n = t;
                        (n.status = "fulfilled"), (n.value = e);
                      }
                    },
                    function (e) {
                      if ("pending" === t.status) {
                        var n = t;
                        (n.status = "rejected"), (n.reason = e);
                      }
                    }
                  );
              }
              switch (t.status) {
                case "fulfilled":
                  return t.value;
                case "rejected":
                  throw (io((e = t.reason)), e);
              }
              throw ((ro = t), Jr);
          }
        }
        function uo(e) {
          try {
            return (0, e._init)(e._payload);
          } catch (t) {
            if (
              null !== t &&
              "object" === typeof t &&
              "function" === typeof t.then
            )
              throw ((ro = t), Jr);
            throw t;
          }
        }
        var ro = null;
        function oo() {
          if (null === ro) throw Error(i(459));
          var e = ro;
          return (ro = null), e;
        }
        function io(e) {
          if (e === Jr || e === Zr) throw Error(i(483));
        }
        var lo = null,
          ao = 0;
        function so(e) {
          var t = ao;
          return (ao += 1), null === lo && (lo = []), no(lo, e, t);
        }
        function co(e, t) {
          (t = t.props.ref), (e.ref = void 0 !== t ? t : null);
        }
        function fo(e, t) {
          if (t.$$typeof === h) throw Error(i(525));
          throw (
            ((e = Object.prototype.toString.call(t)),
            Error(
              i(
                31,
                "[object Object]" === e
                  ? "object with keys {" + Object.keys(t).join(", ") + "}"
                  : e
              )
            ))
          );
        }
        function po(e) {
          function t(t, n) {
            if (e) {
              var u = t.deletions;
              null === u ? ((t.deletions = [n]), (t.flags |= 16)) : u.push(n);
            }
          }
          function n(n, u) {
            if (!e) return null;
            for (; null !== u; ) t(n, u), (u = u.sibling);
            return null;
          }
          function u(e) {
            for (var t = new Map(); null !== e; )
              null !== e.key ? t.set(e.key, e) : t.set(e.index, e),
                (e = e.sibling);
            return t;
          }
          function r(e, t) {
            return ((e = ju(e, t)).index = 0), (e.sibling = null), e;
          }
          function o(t, n, u) {
            return (
              (t.index = u),
              e
                ? null !== (u = t.alternate)
                  ? (u = u.index) < n
                    ? ((t.flags |= 67108866), n)
                    : u
                  : ((t.flags |= 67108866), n)
                : ((t.flags |= 1048576), n)
            );
          }
          function l(t) {
            return e && null === t.alternate && (t.flags |= 67108866), t;
          }
          function a(e, t, n, u) {
            return null === t || 6 !== t.tag
              ? (((t = Vu(n, e.mode, u)).return = e), t)
              : (((t = r(t, n)).return = e), t);
          }
          function s(e, t, n, u) {
            var o = n.type;
            return o === g
              ? d(e, t, n.props.children, u, n.key)
              : null !== t &&
                (t.elementType === o ||
                  ("object" === typeof o &&
                    null !== o &&
                    o.$$typeof === k &&
                    uo(o) === t.type))
              ? (co((t = r(t, n.props)), n), (t.return = e), t)
              : (co((t = Hu(n.type, n.key, n.props, null, e.mode, u)), n),
                (t.return = e),
                t);
          }
          function c(e, t, n, u) {
            return null === t ||
              4 !== t.tag ||
              t.stateNode.containerInfo !== n.containerInfo ||
              t.stateNode.implementation !== n.implementation
              ? (((t = $u(n, e.mode, u)).return = e), t)
              : (((t = r(t, n.children || [])).return = e), t);
          }
          function d(e, t, n, u, o) {
            return null === t || 7 !== t.tag
              ? (((t = qu(n, e.mode, u, o)).return = e), t)
              : (((t = r(t, n)).return = e), t);
          }
          function f(e, t, n) {
            if (
              ("string" === typeof t && "" !== t) ||
              "number" === typeof t ||
              "bigint" === typeof t
            )
              return ((t = Vu("" + t, e.mode, n)).return = e), t;
            if ("object" === typeof t && null !== t) {
              switch (t.$$typeof) {
                case D:
                  return (
                    co((n = Hu(t.type, t.key, t.props, null, e.mode, n)), t),
                    (n.return = e),
                    n
                  );
                case m:
                  return ((t = $u(t, e.mode, n)).return = e), t;
                case k:
                  return f(e, (t = uo(t)), n);
              }
              if (O(t) || _(t))
                return ((t = qu(t, e.mode, n, null)).return = e), t;
              if ("function" === typeof t.then) return f(e, so(t), n);
              if (t.$$typeof === C) return f(e, Or(e, t), n);
              fo(e, t);
            }
            return null;
          }
          function p(e, t, n, u) {
            var r = null !== t ? t.key : null;
            if (
              ("string" === typeof n && "" !== n) ||
              "number" === typeof n ||
              "bigint" === typeof n
            )
              return null !== r ? null : a(e, t, "" + n, u);
            if ("object" === typeof n && null !== n) {
              switch (n.$$typeof) {
                case D:
                  return n.key === r ? s(e, t, n, u) : null;
                case m:
                  return n.key === r ? c(e, t, n, u) : null;
                case k:
                  return p(e, t, (n = uo(n)), u);
              }
              if (O(n) || _(n)) return null !== r ? null : d(e, t, n, u, null);
              if ("function" === typeof n.then) return p(e, t, so(n), u);
              if (n.$$typeof === C) return p(e, t, Or(e, n), u);
              fo(e, n);
            }
            return null;
          }
          function h(e, t, n, u, r) {
            if (
              ("string" === typeof u && "" !== u) ||
              "number" === typeof u ||
              "bigint" === typeof u
            )
              return a(t, (e = e.get(n) || null), "" + u, r);
            if ("object" === typeof u && null !== u) {
              switch (u.$$typeof) {
                case D:
                  return s(
                    t,
                    (e = e.get(null === u.key ? n : u.key) || null),
                    u,
                    r
                  );
                case m:
                  return c(
                    t,
                    (e = e.get(null === u.key ? n : u.key) || null),
                    u,
                    r
                  );
                case k:
                  return h(e, t, n, (u = uo(u)), r);
              }
              if (O(u) || _(u)) return d(t, (e = e.get(n) || null), u, r, null);
              if ("function" === typeof u.then) return h(e, t, n, so(u), r);
              if (u.$$typeof === C) return h(e, t, n, Or(t, u), r);
              fo(t, u);
            }
            return null;
          }
          function y(a, s, c, d) {
            if (
              ("object" === typeof c &&
                null !== c &&
                c.type === g &&
                null === c.key &&
                (c = c.props.children),
              "object" === typeof c && null !== c)
            ) {
              switch (c.$$typeof) {
                case D:
                  e: {
                    for (var v = c.key; null !== s; ) {
                      if (s.key === v) {
                        if ((v = c.type) === g) {
                          if (7 === s.tag) {
                            n(a, s.sibling),
                              ((d = r(s, c.props.children)).return = a),
                              (a = d);
                            break e;
                          }
                        } else if (
                          s.elementType === v ||
                          ("object" === typeof v &&
                            null !== v &&
                            v.$$typeof === k &&
                            uo(v) === s.type)
                        ) {
                          n(a, s.sibling),
                            co((d = r(s, c.props)), c),
                            (d.return = a),
                            (a = d);
                          break e;
                        }
                        n(a, s);
                        break;
                      }
                      t(a, s), (s = s.sibling);
                    }
                    c.type === g
                      ? (((d = qu(c.props.children, a.mode, d, c.key)).return =
                          a),
                        (a = d))
                      : (co(
                          (d = Hu(c.type, c.key, c.props, null, a.mode, d)),
                          c
                        ),
                        (d.return = a),
                        (a = d));
                  }
                  return l(a);
                case m:
                  e: {
                    for (v = c.key; null !== s; ) {
                      if (s.key === v) {
                        if (
                          4 === s.tag &&
                          s.stateNode.containerInfo === c.containerInfo &&
                          s.stateNode.implementation === c.implementation
                        ) {
                          n(a, s.sibling),
                            ((d = r(s, c.children || [])).return = a),
                            (a = d);
                          break e;
                        }
                        n(a, s);
                        break;
                      }
                      t(a, s), (s = s.sibling);
                    }
                    ((d = $u(c, a.mode, d)).return = a), (a = d);
                  }
                  return l(a);
                case k:
                  return y(a, s, (c = uo(c)), d);
              }
              if (O(c))
                return (function (r, i, l, a) {
                  for (
                    var s = null, c = null, d = i, D = (i = 0), m = null;
                    null !== d && D < l.length;
                    D++
                  ) {
                    d.index > D ? ((m = d), (d = null)) : (m = d.sibling);
                    var g = p(r, d, l[D], a);
                    if (null === g) {
                      null === d && (d = m);
                      break;
                    }
                    e && d && null === g.alternate && t(r, d),
                      (i = o(g, i, D)),
                      null === c ? (s = g) : (c.sibling = g),
                      (c = g),
                      (d = m);
                  }
                  if (D === l.length) return n(r, d), dr && rr(r, D), s;
                  if (null === d) {
                    for (; D < l.length; D++)
                      null !== (d = f(r, l[D], a)) &&
                        ((i = o(d, i, D)),
                        null === c ? (s = d) : (c.sibling = d),
                        (c = d));
                    return dr && rr(r, D), s;
                  }
                  for (d = u(d); D < l.length; D++)
                    null !== (m = h(d, r, D, l[D], a)) &&
                      (e &&
                        null !== m.alternate &&
                        d.delete(null === m.key ? D : m.key),
                      (i = o(m, i, D)),
                      null === c ? (s = m) : (c.sibling = m),
                      (c = m));
                  return (
                    e &&
                      d.forEach(function (e) {
                        return t(r, e);
                      }),
                    dr && rr(r, D),
                    s
                  );
                })(a, s, c, d);
              if (_(c)) {
                if ("function" !== typeof (v = _(c))) throw Error(i(150));
                return (function (r, l, a, s) {
                  if (null == a) throw Error(i(151));
                  for (
                    var c = null,
                      d = null,
                      D = l,
                      m = (l = 0),
                      g = null,
                      y = a.next();
                    null !== D && !y.done;
                    m++, y = a.next()
                  ) {
                    D.index > m ? ((g = D), (D = null)) : (g = D.sibling);
                    var v = p(r, D, y.value, s);
                    if (null === v) {
                      null === D && (D = g);
                      break;
                    }
                    e && D && null === v.alternate && t(r, D),
                      (l = o(v, l, m)),
                      null === d ? (c = v) : (d.sibling = v),
                      (d = v),
                      (D = g);
                  }
                  if (y.done) return n(r, D), dr && rr(r, m), c;
                  if (null === D) {
                    for (; !y.done; m++, y = a.next())
                      null !== (y = f(r, y.value, s)) &&
                        ((l = o(y, l, m)),
                        null === d ? (c = y) : (d.sibling = y),
                        (d = y));
                    return dr && rr(r, m), c;
                  }
                  for (D = u(D); !y.done; m++, y = a.next())
                    null !== (y = h(D, r, m, y.value, s)) &&
                      (e &&
                        null !== y.alternate &&
                        D.delete(null === y.key ? m : y.key),
                      (l = o(y, l, m)),
                      null === d ? (c = y) : (d.sibling = y),
                      (d = y));
                  return (
                    e &&
                      D.forEach(function (e) {
                        return t(r, e);
                      }),
                    dr && rr(r, m),
                    c
                  );
                })(a, s, (c = v.call(c)), d);
              }
              if ("function" === typeof c.then) return y(a, s, so(c), d);
              if (c.$$typeof === C) return y(a, s, Or(a, c), d);
              fo(a, c);
            }
            return ("string" === typeof c && "" !== c) ||
              "number" === typeof c ||
              "bigint" === typeof c
              ? ((c = "" + c),
                null !== s && 6 === s.tag
                  ? (n(a, s.sibling), ((d = r(s, c)).return = a), (a = d))
                  : (n(a, s), ((d = Vu(c, a.mode, d)).return = a), (a = d)),
                l(a))
              : n(a, s);
          }
          return function (e, t, n, u) {
            try {
              ao = 0;
              var r = y(e, t, n, u);
              return (lo = null), r;
            } catch (i) {
              if (i === Jr || i === Zr) throw i;
              var o = zu(29, i, null, e.mode);
              return (o.lanes = u), (o.return = e), o;
            }
          };
        }
        var ho = po(!0),
          Do = po(!1),
          mo = !1;
        function go(e) {
          e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: { pending: null, lanes: 0, hiddenCallbacks: null },
            callbacks: null,
          };
        }
        function yo(e, t) {
          (e = e.updateQueue),
            t.updateQueue === e &&
              (t.updateQueue = {
                baseState: e.baseState,
                firstBaseUpdate: e.firstBaseUpdate,
                lastBaseUpdate: e.lastBaseUpdate,
                shared: e.shared,
                callbacks: null,
              });
        }
        function vo(e) {
          return { lane: e, tag: 0, payload: null, callback: null, next: null };
        }
        function Fo(e, t, n) {
          var u = e.updateQueue;
          if (null === u) return null;
          if (((u = u.shared), 0 !== (2 & ps))) {
            var r = u.pending;
            return (
              null === r ? (t.next = t) : ((t.next = r.next), (r.next = t)),
              (u.pending = t),
              (t = Nu(e)),
              Iu(e, null, n),
              t
            );
          }
          return Pu(e, u, t, n), Nu(e);
        }
        function Co(e, t, n) {
          if (
            null !== (t = t.updateQueue) &&
            ((t = t.shared), 0 !== (4194048 & n))
          ) {
            var u = t.lanes;
            (n |= u &= e.pendingLanes), (t.lanes = n), Ie(e, n);
          }
        }
        function Eo(e, t) {
          var n = e.updateQueue,
            u = e.alternate;
          if (null !== u && n === (u = u.updateQueue)) {
            var r = null,
              o = null;
            if (null !== (n = n.firstBaseUpdate)) {
              do {
                var i = {
                  lane: n.lane,
                  tag: n.tag,
                  payload: n.payload,
                  callback: null,
                  next: null,
                };
                null === o ? (r = o = i) : (o = o.next = i), (n = n.next);
              } while (null !== n);
              null === o ? (r = o = t) : (o = o.next = t);
            } else r = o = t;
            return (
              (n = {
                baseState: u.baseState,
                firstBaseUpdate: r,
                lastBaseUpdate: o,
                shared: u.shared,
                callbacks: u.callbacks,
              }),
              void (e.updateQueue = n)
            );
          }
          null === (e = n.lastBaseUpdate)
            ? (n.firstBaseUpdate = t)
            : (e.next = t),
            (n.lastBaseUpdate = t);
        }
        var bo = !1;
        function Ao() {
          if (bo) {
            if (null !== Vr) throw Vr;
          }
        }
        function wo(e, t, n, u) {
          bo = !1;
          var r = e.updateQueue;
          mo = !1;
          var o = r.firstBaseUpdate,
            i = r.lastBaseUpdate,
            l = r.shared.pending;
          if (null !== l) {
            r.shared.pending = null;
            var a = l,
              s = a.next;
            (a.next = null), null === i ? (o = s) : (i.next = s), (i = a);
            var c = e.alternate;
            null !== c &&
              (l = (c = c.updateQueue).lastBaseUpdate) !== i &&
              (null === l ? (c.firstBaseUpdate = s) : (l.next = s),
              (c.lastBaseUpdate = a));
          }
          if (null !== o) {
            var d = r.baseState;
            for (i = 0, c = s = a = null, l = o; ; ) {
              var f = -536870913 & l.lane,
                h = f !== l.lane;
              if (h ? (ms & f) === f : (u & f) === f) {
                0 !== f && f === qr && (bo = !0),
                  null !== c &&
                    (c = c.next =
                      {
                        lane: 0,
                        tag: l.tag,
                        payload: l.payload,
                        callback: null,
                        next: null,
                      });
                e: {
                  var D = e,
                    m = l;
                  f = t;
                  var g = n;
                  switch (m.tag) {
                    case 1:
                      if ("function" === typeof (D = m.payload)) {
                        d = D.call(g, d, f);
                        break e;
                      }
                      d = D;
                      break e;
                    case 3:
                      D.flags = (-65537 & D.flags) | 128;
                    case 0:
                      if (
                        null ===
                          (f =
                            "function" === typeof (D = m.payload)
                              ? D.call(g, d, f)
                              : D) ||
                        void 0 === f
                      )
                        break e;
                      d = p({}, d, f);
                      break e;
                    case 2:
                      mo = !0;
                  }
                }
                null !== (f = l.callback) &&
                  ((e.flags |= 64),
                  h && (e.flags |= 8192),
                  null === (h = r.callbacks) ? (r.callbacks = [f]) : h.push(f));
              } else
                (h = {
                  lane: f,
                  tag: l.tag,
                  payload: l.payload,
                  callback: l.callback,
                  next: null,
                }),
                  null === c ? ((s = c = h), (a = d)) : (c = c.next = h),
                  (i |= f);
              if (null === (l = l.next)) {
                if (null === (l = r.shared.pending)) break;
                (l = (h = l).next),
                  (h.next = null),
                  (r.lastBaseUpdate = h),
                  (r.shared.pending = null);
              }
            }
            null === c && (a = d),
              (r.baseState = a),
              (r.firstBaseUpdate = s),
              (r.lastBaseUpdate = c),
              null === o && (r.shared.lanes = 0),
              (As |= i),
              (e.lanes = i),
              (e.memoizedState = d);
          }
        }
        function ko(e, t) {
          if ("function" !== typeof e) throw Error(i(191, e));
          e.call(t);
        }
        function xo(e, t) {
          var n = e.callbacks;
          if (null !== n)
            for (e.callbacks = null, e = 0; e < n.length; e++) ko(n[e], t);
        }
        var So = M(null),
          Bo = M(0);
        function _o(e, t) {
          U(Bo, (e = Es)), U(So, t), (Es = e | t.baseLanes);
        }
        function Po() {
          U(Bo, Es), U(So, So.current);
        }
        function To() {
          (Es = Bo.current), j(So), j(Bo);
        }
        var Oo = M(null),
          Io = null;
        function No(e) {
          var t = e.alternate;
          U(jo, 1 & jo.current),
            U(Oo, e),
            null === Io &&
              (null === t || null !== So.current || null !== t.memoizedState) &&
              (Io = e);
        }
        function Lo(e) {
          U(jo, jo.current), U(Oo, e), null === Io && (Io = e);
        }
        function Ro(e) {
          22 === e.tag
            ? (U(jo, jo.current), U(Oo, e), null === Io && (Io = e))
            : zo();
        }
        function zo() {
          U(jo, jo.current), U(Oo, Oo.current);
        }
        function Mo(e) {
          j(Oo), Io === e && (Io = null), j(jo);
        }
        var jo = M(0);
        function Uo(e) {
          for (var t = e; null !== t; ) {
            if (13 === t.tag) {
              var n = t.memoizedState;
              if (null !== n && (null === (n = n.dehydrated) || Pd(n) || Td(n)))
                return t;
            } else if (
              19 !== t.tag ||
              ("forwards" !== t.memoizedProps.revealOrder &&
                "backwards" !== t.memoizedProps.revealOrder &&
                "unstable_legacy-backwards" !== t.memoizedProps.revealOrder &&
                "together" !== t.memoizedProps.revealOrder)
            ) {
              if (null !== t.child) {
                (t.child.return = t), (t = t.child);
                continue;
              }
            } else if (0 !== (128 & t.flags)) return t;
            if (t === e) break;
            for (; null === t.sibling; ) {
              if (null === t.return || t.return === e) return null;
              t = t.return;
            }
            (t.sibling.return = t.return), (t = t.sibling);
          }
          return null;
        }
        var Ho = 0,
          qo = null,
          Vo = null,
          Wo = null,
          $o = !1,
          Qo = !1,
          Ko = !1,
          Xo = 0,
          Yo = 0,
          Jo = null,
          Go = 0;
        function Zo() {
          throw Error(i(321));
        }
        function ei(e, t) {
          if (null === t) return !1;
          for (var n = 0; n < t.length && n < e.length; n++)
            if (!Gn(e[n], t[n])) return !1;
          return !0;
        }
        function ti(e, t, n, u, r, o) {
          return (
            (Ho = o),
            (qo = t),
            (t.memoizedState = null),
            (t.updateQueue = null),
            (t.lanes = 0),
            (I.H = null === e || null === e.memoizedState ? ml : gl),
            (Ko = !1),
            (o = n(u, r)),
            (Ko = !1),
            Qo && (o = ui(t, n, u, r)),
            ni(e),
            o
          );
        }
        function ni(e) {
          I.H = Dl;
          var t = null !== Vo && null !== Vo.next;
          if (
            ((Ho = 0),
            (Wo = Vo = qo = null),
            ($o = !1),
            (Yo = 0),
            (Jo = null),
            t)
          )
            throw Error(i(300));
          null === e ||
            Ol ||
            (null !== (e = e.dependencies) && _r(e) && (Ol = !0));
        }
        function ui(e, t, n, u) {
          qo = e;
          var r = 0;
          do {
            if ((Qo && (Jo = null), (Yo = 0), (Qo = !1), 25 <= r))
              throw Error(i(301));
            if (((r += 1), (Wo = Vo = null), null != e.updateQueue)) {
              var o = e.updateQueue;
              (o.lastEffect = null),
                (o.events = null),
                (o.stores = null),
                null != o.memoCache && (o.memoCache.index = 0);
            }
            (I.H = yl), (o = t(n, u));
          } while (Qo);
          return o;
        }
        function ri() {
          var e = I.H,
            t = e.useState()[0];
          return (
            (t = "function" === typeof t.then ? ci(t) : t),
            (e = e.useState()[0]),
            (null !== Vo ? Vo.memoizedState : null) !== e && (qo.flags |= 1024),
            t
          );
        }
        function oi() {
          var e = 0 !== Xo;
          return (Xo = 0), e;
        }
        function ii(e, t, n) {
          (t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n);
        }
        function li(e) {
          if ($o) {
            for (e = e.memoizedState; null !== e; ) {
              var t = e.queue;
              null !== t && (t.pending = null), (e = e.next);
            }
            $o = !1;
          }
          (Ho = 0),
            (Wo = Vo = qo = null),
            (Qo = !1),
            (Yo = Xo = 0),
            (Jo = null);
        }
        function ai() {
          var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null,
          };
          return (
            null === Wo ? (qo.memoizedState = Wo = e) : (Wo = Wo.next = e), Wo
          );
        }
        function si() {
          if (null === Vo) {
            var e = qo.alternate;
            e = null !== e ? e.memoizedState : null;
          } else e = Vo.next;
          var t = null === Wo ? qo.memoizedState : Wo.next;
          if (null !== t) (Wo = t), (Vo = e);
          else {
            if (null === e) {
              if (null === qo.alternate) throw Error(i(467));
              throw Error(i(310));
            }
            (e = {
              memoizedState: (Vo = e).memoizedState,
              baseState: Vo.baseState,
              baseQueue: Vo.baseQueue,
              queue: Vo.queue,
              next: null,
            }),
              null === Wo ? (qo.memoizedState = Wo = e) : (Wo = Wo.next = e);
          }
          return Wo;
        }
        function ci(e) {
          var t = Yo;
          return (
            (Yo += 1),
            null === Jo && (Jo = []),
            (e = no(Jo, e, t)),
            (t = qo),
            null === (null === Wo ? t.memoizedState : Wo.next) &&
              ((t = t.alternate),
              (I.H = null === t || null === t.memoizedState ? ml : gl)),
            e
          );
        }
        function di(e) {
          if (null !== e && "object" === typeof e) {
            if ("function" === typeof e.then) return ci(e);
            if (e.$$typeof === C) return Tr(e);
          }
          throw Error(i(438, String(e)));
        }
        function fi(e) {
          var t = null,
            n = qo.updateQueue;
          if ((null !== n && (t = n.memoCache), null == t)) {
            var u = qo.alternate;
            null !== u &&
              null !== (u = u.updateQueue) &&
              null != (u = u.memoCache) &&
              (t = {
                data: u.data.map(function (e) {
                  return e.slice();
                }),
                index: 0,
              });
          }
          if (
            (null == t && (t = { data: [], index: 0 }),
            null === n &&
              ((n = {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null,
              }),
              (qo.updateQueue = n)),
            (n.memoCache = t),
            void 0 === (n = t.data[t.index]))
          )
            for (n = t.data[t.index] = Array(e), u = 0; u < e; u++) n[u] = S;
          return t.index++, n;
        }
        function pi(e, t) {
          return "function" === typeof t ? t(e) : t;
        }
        function hi(e) {
          return Di(si(), Vo, e);
        }
        function Di(e, t, n) {
          var u = e.queue;
          if (null === u) throw Error(i(311));
          u.lastRenderedReducer = n;
          var r = e.baseQueue,
            o = u.pending;
          if (null !== o) {
            if (null !== r) {
              var l = r.next;
              (r.next = o.next), (o.next = l);
            }
            (t.baseQueue = r = o), (u.pending = null);
          }
          if (((o = e.baseState), null === r)) e.memoizedState = o;
          else {
            var a = (l = null),
              s = null,
              c = (t = r.next),
              d = !1;
            do {
              var f = -536870913 & c.lane;
              if (f !== c.lane ? (ms & f) === f : (Ho & f) === f) {
                var p = c.revertLane;
                if (0 === p)
                  null !== s &&
                    (s = s.next =
                      {
                        lane: 0,
                        revertLane: 0,
                        gesture: null,
                        action: c.action,
                        hasEagerState: c.hasEagerState,
                        eagerState: c.eagerState,
                        next: null,
                      }),
                    f === qr && (d = !0);
                else {
                  if ((Ho & p) === p) {
                    (c = c.next), p === qr && (d = !0);
                    continue;
                  }
                  (f = {
                    lane: 0,
                    revertLane: c.revertLane,
                    gesture: null,
                    action: c.action,
                    hasEagerState: c.hasEagerState,
                    eagerState: c.eagerState,
                    next: null,
                  }),
                    null === s ? ((a = s = f), (l = o)) : (s = s.next = f),
                    (qo.lanes |= p),
                    (As |= p);
                }
                (f = c.action),
                  Ko && n(o, f),
                  (o = c.hasEagerState ? c.eagerState : n(o, f));
              } else
                (p = {
                  lane: f,
                  revertLane: c.revertLane,
                  gesture: c.gesture,
                  action: c.action,
                  hasEagerState: c.hasEagerState,
                  eagerState: c.eagerState,
                  next: null,
                }),
                  null === s ? ((a = s = p), (l = o)) : (s = s.next = p),
                  (qo.lanes |= f),
                  (As |= f);
              c = c.next;
            } while (null !== c && c !== t);
            if (
              (null === s ? (l = o) : (s.next = a),
              !Gn(o, e.memoizedState) && ((Ol = !0), d && null !== (n = Vr)))
            )
              throw n;
            (e.memoizedState = o),
              (e.baseState = l),
              (e.baseQueue = s),
              (u.lastRenderedState = o);
          }
          return null === r && (u.lanes = 0), [e.memoizedState, u.dispatch];
        }
        function mi(e) {
          var t = si(),
            n = t.queue;
          if (null === n) throw Error(i(311));
          n.lastRenderedReducer = e;
          var u = n.dispatch,
            r = n.pending,
            o = t.memoizedState;
          if (null !== r) {
            n.pending = null;
            var l = (r = r.next);
            do {
              (o = e(o, l.action)), (l = l.next);
            } while (l !== r);
            Gn(o, t.memoizedState) || (Ol = !0),
              (t.memoizedState = o),
              null === t.baseQueue && (t.baseState = o),
              (n.lastRenderedState = o);
          }
          return [o, u];
        }
        function gi(e, t, n) {
          var u = qo,
            r = si(),
            o = dr;
          if (o) {
            if (void 0 === n) throw Error(i(407));
            n = n();
          } else n = t();
          var l = !Gn((Vo || r).memoizedState, n);
          if (
            (l && ((r.memoizedState = n), (Ol = !0)),
            (r = r.queue),
            Hi(Fi.bind(null, u, r, e), [e]),
            r.getSnapshot !== t ||
              l ||
              (null !== Wo && 1 & Wo.memoizedState.tag))
          ) {
            if (
              ((u.flags |= 2048),
              Ri(9, { destroy: void 0 }, vi.bind(null, u, r, n, t), null),
              null === hs)
            )
              throw Error(i(349));
            o || 0 !== (127 & Ho) || yi(u, t, n);
          }
          return n;
        }
        function yi(e, t, n) {
          (e.flags |= 16384),
            (e = { getSnapshot: t, value: n }),
            null === (t = qo.updateQueue)
              ? ((t = {
                  lastEffect: null,
                  events: null,
                  stores: null,
                  memoCache: null,
                }),
                (qo.updateQueue = t),
                (t.stores = [e]))
              : null === (n = t.stores)
              ? (t.stores = [e])
              : n.push(e);
        }
        function vi(e, t, n, u) {
          (t.value = n), (t.getSnapshot = u), Ci(t) && Ei(e);
        }
        function Fi(e, t, n) {
          return n(function () {
            Ci(t) && Ei(e);
          });
        }
        function Ci(e) {
          var t = e.getSnapshot;
          e = e.value;
          try {
            var n = t();
            return !Gn(e, n);
          } catch (u) {
            return !0;
          }
        }
        function Ei(e) {
          var t = Ou(e, 2);
          null !== t && Ks(t, e, 2);
        }
        function bi(e) {
          var t = ai();
          if ("function" === typeof e) {
            var n = e;
            if (((e = n()), Ko)) {
              ve(!0);
              try {
                n();
              } finally {
                ve(!1);
              }
            }
          }
          return (
            (t.memoizedState = t.baseState = e),
            (t.queue = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: pi,
              lastRenderedState: e,
            }),
            t
          );
        }
        function Ai(e, t, n, u) {
          return (e.baseState = n), Di(e, Vo, "function" === typeof u ? u : pi);
        }
        function wi(e, t, n, u, r) {
          if (fl(e)) throw Error(i(485));
          if (null !== (e = t.action)) {
            var o = {
              payload: r,
              action: e,
              next: null,
              isTransition: !0,
              status: "pending",
              value: null,
              reason: null,
              listeners: [],
              then: function (e) {
                o.listeners.push(e);
              },
            };
            null !== I.T ? n(!0) : (o.isTransition = !1),
              u(o),
              null === (n = t.pending)
                ? ((o.next = t.pending = o), ki(t, o))
                : ((o.next = n.next), (t.pending = n.next = o));
          }
        }
        function ki(e, t) {
          var n = t.action,
            u = t.payload,
            r = e.state;
          if (t.isTransition) {
            var o = I.T,
              i = {};
            I.T = i;
            try {
              var l = n(r, u),
                a = I.S;
              null !== a && a(i, l), xi(e, t, l);
            } catch (s) {
              Bi(e, t, s);
            } finally {
              null !== o && null !== i.types && (o.types = i.types), (I.T = o);
            }
          } else
            try {
              xi(e, t, (o = n(r, u)));
            } catch (c) {
              Bi(e, t, c);
            }
        }
        function xi(e, t, n) {
          null !== n && "object" === typeof n && "function" === typeof n.then
            ? n.then(
                function (n) {
                  Si(e, t, n);
                },
                function (n) {
                  return Bi(e, t, n);
                }
              )
            : Si(e, t, n);
        }
        function Si(e, t, n) {
          (t.status = "fulfilled"),
            (t.value = n),
            _i(t),
            (e.state = n),
            null !== (t = e.pending) &&
              ((n = t.next) === t
                ? (e.pending = null)
                : ((n = n.next), (t.next = n), ki(e, n)));
        }
        function Bi(e, t, n) {
          var u = e.pending;
          if (((e.pending = null), null !== u)) {
            u = u.next;
            do {
              (t.status = "rejected"), (t.reason = n), _i(t), (t = t.next);
            } while (t !== u);
          }
          e.action = null;
        }
        function _i(e) {
          e = e.listeners;
          for (var t = 0; t < e.length; t++) (0, e[t])();
        }
        function Pi(e, t) {
          return t;
        }
        function Ti(e, t) {
          if (dr) {
            var n = hs.formState;
            if (null !== n) {
              e: {
                var u = qo;
                if (dr) {
                  if (cr) {
                    t: {
                      for (var r = cr, o = pr; 8 !== r.nodeType; ) {
                        if (!o) {
                          r = null;
                          break t;
                        }
                        if (null === (r = Od(r.nextSibling))) {
                          r = null;
                          break t;
                        }
                      }
                      r = "F!" === (o = r.data) || "F" === o ? r : null;
                    }
                    if (r) {
                      (cr = Od(r.nextSibling)), (u = "F!" === r.data);
                      break e;
                    }
                  }
                  Dr(u);
                }
                u = !1;
              }
              u && (t = n[0]);
            }
          }
          return (
            ((n = ai()).memoizedState = n.baseState = t),
            (u = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: Pi,
              lastRenderedState: t,
            }),
            (n.queue = u),
            (n = sl.bind(null, qo, u)),
            (u.dispatch = n),
            (u = bi(!1)),
            (o = dl.bind(null, qo, !1, u.queue)),
            (r = { state: t, dispatch: null, action: e, pending: null }),
            ((u = ai()).queue = r),
            (n = wi.bind(null, qo, r, o, n)),
            (r.dispatch = n),
            (u.memoizedState = e),
            [t, n, !1]
          );
        }
        function Oi(e) {
          return Ii(si(), Vo, e);
        }
        function Ii(e, t, n) {
          if (
            ((t = Di(e, t, Pi)[0]),
            (e = hi(pi)[0]),
            "object" === typeof t && null !== t && "function" === typeof t.then)
          )
            try {
              var u = ci(t);
            } catch (i) {
              if (i === Jr) throw Zr;
              throw i;
            }
          else u = t;
          var r = (t = si()).queue,
            o = r.dispatch;
          return (
            n !== t.memoizedState &&
              ((qo.flags |= 2048),
              Ri(9, { destroy: void 0 }, Ni.bind(null, r, n), null)),
            [u, o, e]
          );
        }
        function Ni(e, t) {
          e.action = t;
        }
        function Li(e) {
          var t = si(),
            n = Vo;
          if (null !== n) return Ii(t, n, e);
          si(), (t = t.memoizedState);
          var u = (n = si()).queue.dispatch;
          return (n.memoizedState = e), [t, u, !1];
        }
        function Ri(e, t, n, u) {
          return (
            (e = { tag: e, create: n, deps: u, inst: t, next: null }),
            null === (t = qo.updateQueue) &&
              ((t = {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null,
              }),
              (qo.updateQueue = t)),
            null === (n = t.lastEffect)
              ? (t.lastEffect = e.next = e)
              : ((u = n.next), (n.next = e), (e.next = u), (t.lastEffect = e)),
            e
          );
        }
        function zi() {
          return si().memoizedState;
        }
        function Mi(e, t, n, u) {
          var r = ai();
          (qo.flags |= e),
            (r.memoizedState = Ri(
              1 | t,
              { destroy: void 0 },
              n,
              void 0 === u ? null : u
            ));
        }
        function ji(e, t, n, u) {
          var r = si();
          u = void 0 === u ? null : u;
          var o = r.memoizedState.inst;
          null !== Vo && null !== u && ei(u, Vo.memoizedState.deps)
            ? (r.memoizedState = Ri(t, o, n, u))
            : ((qo.flags |= e), (r.memoizedState = Ri(1 | t, o, n, u)));
        }
        function Ui(e, t) {
          Mi(8390656, 8, e, t);
        }
        function Hi(e, t) {
          ji(2048, 8, e, t);
        }
        function qi(e) {
          var t = si().memoizedState;
          return (
            (function (e) {
              qo.flags |= 4;
              var t = qo.updateQueue;
              if (null === t)
                (t = {
                  lastEffect: null,
                  events: null,
                  stores: null,
                  memoCache: null,
                }),
                  (qo.updateQueue = t),
                  (t.events = [e]);
              else {
                var n = t.events;
                null === n ? (t.events = [e]) : n.push(e);
              }
            })({ ref: t, nextImpl: e }),
            function () {
              if (0 !== (2 & ps)) throw Error(i(440));
              return t.impl.apply(void 0, arguments);
            }
          );
        }
        function Vi(e, t) {
          return ji(4, 2, e, t);
        }
        function Wi(e, t) {
          return ji(4, 4, e, t);
        }
        function $i(e, t) {
          if ("function" === typeof t) {
            e = e();
            var n = t(e);
            return function () {
              "function" === typeof n ? n() : t(null);
            };
          }
          if (null !== t && void 0 !== t)
            return (
              (e = e()),
              (t.current = e),
              function () {
                t.current = null;
              }
            );
        }
        function Qi(e, t, n) {
          (n = null !== n && void 0 !== n ? n.concat([e]) : null),
            ji(4, 4, $i.bind(null, t, e), n);
        }
        function Ki() {}
        function Xi(e, t) {
          var n = si();
          t = void 0 === t ? null : t;
          var u = n.memoizedState;
          return null !== t && ei(t, u[1])
            ? u[0]
            : ((n.memoizedState = [e, t]), e);
        }
        function Yi(e, t) {
          var n = si();
          t = void 0 === t ? null : t;
          var u = n.memoizedState;
          if (null !== t && ei(t, u[1])) return u[0];
          if (((u = e()), Ko)) {
            ve(!0);
            try {
              e();
            } finally {
              ve(!1);
            }
          }
          return (n.memoizedState = [u, t]), u;
        }
        function Ji(e, t, n) {
          return void 0 === n ||
            (0 !== (1073741824 & Ho) && 0 === (261930 & ms))
            ? (e.memoizedState = t)
            : ((e.memoizedState = n),
              (e = Qs()),
              (qo.lanes |= e),
              (As |= e),
              n);
        }
        function Gi(e, t, n, u) {
          return Gn(n, t)
            ? n
            : null !== So.current
            ? ((e = Ji(e, n, u)), Gn(e, t) || (Ol = !0), e)
            : 0 === (42 & Ho) ||
              (0 !== (1073741824 & Ho) && 0 === (261930 & ms))
            ? ((Ol = !0), (e.memoizedState = n))
            : ((e = Qs()), (qo.lanes |= e), (As |= e), t);
        }
        function Zi(e, t, n, u, r) {
          var o = N.p;
          N.p = 0 !== o && 8 > o ? o : 8;
          var i = I.T,
            l = {};
          (I.T = l), dl(e, !1, t, n);
          try {
            var a = r(),
              s = I.S;
            if (
              (null !== s && s(l, a),
              null !== a &&
                "object" === typeof a &&
                "function" === typeof a.then)
            )
              cl(
                e,
                t,
                (function (e, t) {
                  var n = [],
                    u = {
                      status: "pending",
                      value: null,
                      reason: null,
                      then: function (e) {
                        n.push(e);
                      },
                    };
                  return (
                    e.then(
                      function () {
                        (u.status = "fulfilled"), (u.value = t);
                        for (var e = 0; e < n.length; e++) (0, n[e])(t);
                      },
                      function (e) {
                        for (
                          u.status = "rejected", u.reason = e, e = 0;
                          e < n.length;
                          e++
                        )
                          (0, n[e])(void 0);
                      }
                    ),
                    u
                  );
                })(a, u),
                $s()
              );
            else cl(e, t, u, $s());
          } catch (c) {
            cl(
              e,
              t,
              { then: function () {}, status: "rejected", reason: c },
              $s()
            );
          } finally {
            (N.p = o),
              null !== i && null !== l.types && (i.types = l.types),
              (I.T = i);
          }
        }
        function el() {}
        function tl(e, t, n, u) {
          if (5 !== e.tag) throw Error(i(476));
          var r = nl(e).queue;
          Zi(
            e,
            r,
            t,
            L,
            null === n
              ? el
              : function () {
                  return ul(e), n(u);
                }
          );
        }
        function nl(e) {
          var t = e.memoizedState;
          if (null !== t) return t;
          var n = {};
          return (
            ((t = {
              memoizedState: L,
              baseState: L,
              baseQueue: null,
              queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: pi,
                lastRenderedState: L,
              },
              next: null,
            }).next = {
              memoizedState: n,
              baseState: n,
              baseQueue: null,
              queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: pi,
                lastRenderedState: n,
              },
              next: null,
            }),
            (e.memoizedState = t),
            null !== (e = e.alternate) && (e.memoizedState = t),
            t
          );
        }
        function ul(e) {
          var t = nl(e);
          null === t.next && (t = e.alternate.memoizedState),
            cl(e, t.next.queue, {}, $s());
        }
        function rl() {
          return Tr(df);
        }
        function ol() {
          return si().memoizedState;
        }
        function il() {
          return si().memoizedState;
        }
        function ll(e) {
          for (var t = e.return; null !== t; ) {
            switch (t.tag) {
              case 24:
              case 3:
                var n = $s(),
                  u = Fo(t, (e = vo(n)), n);
                return (
                  null !== u && (Ks(u, t, n), Co(u, t, n)),
                  (t = { cache: Mr() }),
                  void (e.payload = t)
                );
            }
            t = t.return;
          }
        }
        function al(e, t, n) {
          var u = $s();
          (n = {
            lane: u,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null,
          }),
            fl(e)
              ? pl(t, n)
              : null !== (n = Tu(e, t, n, u)) && (Ks(n, e, u), hl(n, t, u));
        }
        function sl(e, t, n) {
          cl(e, t, n, $s());
        }
        function cl(e, t, n, u) {
          var r = {
            lane: u,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null,
          };
          if (fl(e)) pl(t, r);
          else {
            var o = e.alternate;
            if (
              0 === e.lanes &&
              (null === o || 0 === o.lanes) &&
              null !== (o = t.lastRenderedReducer)
            )
              try {
                var i = t.lastRenderedState,
                  l = o(i, n);
                if (((r.hasEagerState = !0), (r.eagerState = l), Gn(l, i)))
                  return Pu(e, t, r, 0), null === hs && _u(), !1;
              } catch (a) {}
            if (null !== (n = Tu(e, t, r, u)))
              return Ks(n, e, u), hl(n, t, u), !0;
          }
          return !1;
        }
        function dl(e, t, n, u) {
          if (
            ((u = {
              lane: 2,
              revertLane: Hc(),
              gesture: null,
              action: u,
              hasEagerState: !1,
              eagerState: null,
              next: null,
            }),
            fl(e))
          ) {
            if (t) throw Error(i(479));
          } else null !== (t = Tu(e, n, u, 2)) && Ks(t, e, 2);
        }
        function fl(e) {
          var t = e.alternate;
          return e === qo || (null !== t && t === qo);
        }
        function pl(e, t) {
          Qo = $o = !0;
          var n = e.pending;
          null === n ? (t.next = t) : ((t.next = n.next), (n.next = t)),
            (e.pending = t);
        }
        function hl(e, t, n) {
          if (0 !== (4194048 & n)) {
            var u = t.lanes;
            (n |= u &= e.pendingLanes), (t.lanes = n), Ie(e, n);
          }
        }
        var Dl = {
          readContext: Tr,
          use: di,
          useCallback: Zo,
          useContext: Zo,
          useEffect: Zo,
          useImperativeHandle: Zo,
          useLayoutEffect: Zo,
          useInsertionEffect: Zo,
          useMemo: Zo,
          useReducer: Zo,
          useRef: Zo,
          useState: Zo,
          useDebugValue: Zo,
          useDeferredValue: Zo,
          useTransition: Zo,
          useSyncExternalStore: Zo,
          useId: Zo,
          useHostTransitionStatus: Zo,
          useFormState: Zo,
          useActionState: Zo,
          useOptimistic: Zo,
          useMemoCache: Zo,
          useCacheRefresh: Zo,
        };
        Dl.useEffectEvent = Zo;
        var ml = {
            readContext: Tr,
            use: di,
            useCallback: function (e, t) {
              return (ai().memoizedState = [e, void 0 === t ? null : t]), e;
            },
            useContext: Tr,
            useEffect: Ui,
            useImperativeHandle: function (e, t, n) {
              (n = null !== n && void 0 !== n ? n.concat([e]) : null),
                Mi(4194308, 4, $i.bind(null, t, e), n);
            },
            useLayoutEffect: function (e, t) {
              return Mi(4194308, 4, e, t);
            },
            useInsertionEffect: function (e, t) {
              Mi(4, 2, e, t);
            },
            useMemo: function (e, t) {
              var n = ai();
              t = void 0 === t ? null : t;
              var u = e();
              if (Ko) {
                ve(!0);
                try {
                  e();
                } finally {
                  ve(!1);
                }
              }
              return (n.memoizedState = [u, t]), u;
            },
            useReducer: function (e, t, n) {
              var u = ai();
              if (void 0 !== n) {
                var r = n(t);
                if (Ko) {
                  ve(!0);
                  try {
                    n(t);
                  } finally {
                    ve(!1);
                  }
                }
              } else r = t;
              return (
                (u.memoizedState = u.baseState = r),
                (e = {
                  pending: null,
                  lanes: 0,
                  dispatch: null,
                  lastRenderedReducer: e,
                  lastRenderedState: r,
                }),
                (u.queue = e),
                (e = e.dispatch = al.bind(null, qo, e)),
                [u.memoizedState, e]
              );
            },
            useRef: function (e) {
              return (e = { current: e }), (ai().memoizedState = e);
            },
            useState: function (e) {
              var t = (e = bi(e)).queue,
                n = sl.bind(null, qo, t);
              return (t.dispatch = n), [e.memoizedState, n];
            },
            useDebugValue: Ki,
            useDeferredValue: function (e, t) {
              return Ji(ai(), e, t);
            },
            useTransition: function () {
              var e = bi(!1);
              return (
                (e = Zi.bind(null, qo, e.queue, !0, !1)),
                (ai().memoizedState = e),
                [!1, e]
              );
            },
            useSyncExternalStore: function (e, t, n) {
              var u = qo,
                r = ai();
              if (dr) {
                if (void 0 === n) throw Error(i(407));
                n = n();
              } else {
                if (((n = t()), null === hs)) throw Error(i(349));
                0 !== (127 & ms) || yi(u, t, n);
              }
              r.memoizedState = n;
              var o = { value: n, getSnapshot: t };
              return (
                (r.queue = o),
                Ui(Fi.bind(null, u, o, e), [e]),
                (u.flags |= 2048),
                Ri(9, { destroy: void 0 }, vi.bind(null, u, o, n, t), null),
                n
              );
            },
            useId: function () {
              var e = ai(),
                t = hs.identifierPrefix;
              if (dr) {
                var n = ur;
                (t =
                  "_" +
                  t +
                  "R_" +
                  (n = (nr & ~(1 << (32 - Fe(nr) - 1))).toString(32) + n)),
                  0 < (n = Xo++) && (t += "H" + n.toString(32)),
                  (t += "_");
              } else t = "_" + t + "r_" + (n = Go++).toString(32) + "_";
              return (e.memoizedState = t);
            },
            useHostTransitionStatus: rl,
            useFormState: Ti,
            useActionState: Ti,
            useOptimistic: function (e) {
              var t = ai();
              t.memoizedState = t.baseState = e;
              var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null,
              };
              return (
                (t.queue = n),
                (t = dl.bind(null, qo, !0, n)),
                (n.dispatch = t),
                [e, t]
              );
            },
            useMemoCache: fi,
            useCacheRefresh: function () {
              return (ai().memoizedState = ll.bind(null, qo));
            },
            useEffectEvent: function (e) {
              var t = ai(),
                n = { impl: e };
              return (
                (t.memoizedState = n),
                function () {
                  if (0 !== (2 & ps)) throw Error(i(440));
                  return n.impl.apply(void 0, arguments);
                }
              );
            },
          },
          gl = {
            readContext: Tr,
            use: di,
            useCallback: Xi,
            useContext: Tr,
            useEffect: Hi,
            useImperativeHandle: Qi,
            useInsertionEffect: Vi,
            useLayoutEffect: Wi,
            useMemo: Yi,
            useReducer: hi,
            useRef: zi,
            useState: function () {
              return hi(pi);
            },
            useDebugValue: Ki,
            useDeferredValue: function (e, t) {
              return Gi(si(), Vo.memoizedState, e, t);
            },
            useTransition: function () {
              var e = hi(pi)[0],
                t = si().memoizedState;
              return ["boolean" === typeof e ? e : ci(e), t];
            },
            useSyncExternalStore: gi,
            useId: ol,
            useHostTransitionStatus: rl,
            useFormState: Oi,
            useActionState: Oi,
            useOptimistic: function (e, t) {
              return Ai(si(), 0, e, t);
            },
            useMemoCache: fi,
            useCacheRefresh: il,
          };
        gl.useEffectEvent = qi;
        var yl = {
          readContext: Tr,
          use: di,
          useCallback: Xi,
          useContext: Tr,
          useEffect: Hi,
          useImperativeHandle: Qi,
          useInsertionEffect: Vi,
          useLayoutEffect: Wi,
          useMemo: Yi,
          useReducer: mi,
          useRef: zi,
          useState: function () {
            return mi(pi);
          },
          useDebugValue: Ki,
          useDeferredValue: function (e, t) {
            var n = si();
            return null === Vo ? Ji(n, e, t) : Gi(n, Vo.memoizedState, e, t);
          },
          useTransition: function () {
            var e = mi(pi)[0],
              t = si().memoizedState;
            return ["boolean" === typeof e ? e : ci(e), t];
          },
          useSyncExternalStore: gi,
          useId: ol,
          useHostTransitionStatus: rl,
          useFormState: Li,
          useActionState: Li,
          useOptimistic: function (e, t) {
            var n = si();
            return null !== Vo
              ? Ai(n, 0, e, t)
              : ((n.baseState = e), [e, n.queue.dispatch]);
          },
          useMemoCache: fi,
          useCacheRefresh: il,
        };
        function vl(e, t, n, u) {
          (n =
            null === (n = n(u, (t = e.memoizedState))) || void 0 === n
              ? t
              : p({}, t, n)),
            (e.memoizedState = n),
            0 === e.lanes && (e.updateQueue.baseState = n);
        }
        yl.useEffectEvent = qi;
        var Fl = {
          enqueueSetState: function (e, t, n) {
            e = e._reactInternals;
            var u = $s(),
              r = vo(u);
            (r.payload = t),
              void 0 !== n && null !== n && (r.callback = n),
              null !== (t = Fo(e, r, u)) && (Ks(t, e, u), Co(t, e, u));
          },
          enqueueReplaceState: function (e, t, n) {
            e = e._reactInternals;
            var u = $s(),
              r = vo(u);
            (r.tag = 1),
              (r.payload = t),
              void 0 !== n && null !== n && (r.callback = n),
              null !== (t = Fo(e, r, u)) && (Ks(t, e, u), Co(t, e, u));
          },
          enqueueForceUpdate: function (e, t) {
            e = e._reactInternals;
            var n = $s(),
              u = vo(n);
            (u.tag = 2),
              void 0 !== t && null !== t && (u.callback = t),
              null !== (t = Fo(e, u, n)) && (Ks(t, e, n), Co(t, e, n));
          },
        };
        function Cl(e, t, n, u, r, o, i) {
          return "function" === typeof (e = e.stateNode).shouldComponentUpdate
            ? e.shouldComponentUpdate(u, o, i)
            : !t.prototype ||
                !t.prototype.isPureReactComponent ||
                !Zn(n, u) ||
                !Zn(r, o);
        }
        function El(e, t, n, u) {
          (e = t.state),
            "function" === typeof t.componentWillReceiveProps &&
              t.componentWillReceiveProps(n, u),
            "function" === typeof t.UNSAFE_componentWillReceiveProps &&
              t.UNSAFE_componentWillReceiveProps(n, u),
            t.state !== e && Fl.enqueueReplaceState(t, t.state, null);
        }
        function bl(e, t) {
          var n = t;
          if ("ref" in t)
            for (var u in ((n = {}), t)) "ref" !== u && (n[u] = t[u]);
          if ((e = e.defaultProps))
            for (var r in (n === t && (n = p({}, n)), e))
              void 0 === n[r] && (n[r] = e[r]);
          return n;
        }
        function Al(e) {
          ku(e);
        }
        function wl(e) {
          console.error(e);
        }
        function kl(e) {
          ku(e);
        }
        function xl(e, t) {
          try {
            (0, e.onUncaughtError)(t.value, { componentStack: t.stack });
          } catch (n) {
            setTimeout(function () {
              throw n;
            });
          }
        }
        function Sl(e, t, n) {
          try {
            (0, e.onCaughtError)(n.value, {
              componentStack: n.stack,
              errorBoundary: 1 === t.tag ? t.stateNode : null,
            });
          } catch (u) {
            setTimeout(function () {
              throw u;
            });
          }
        }
        function Bl(e, t, n) {
          return (
            ((n = vo(n)).tag = 3),
            (n.payload = { element: null }),
            (n.callback = function () {
              xl(e, t);
            }),
            n
          );
        }
        function _l(e) {
          return ((e = vo(e)).tag = 3), e;
        }
        function Pl(e, t, n, u) {
          var r = n.type.getDerivedStateFromError;
          if ("function" === typeof r) {
            var o = u.value;
            (e.payload = function () {
              return r(o);
            }),
              (e.callback = function () {
                Sl(t, n, u);
              });
          }
          var i = n.stateNode;
          null !== i &&
            "function" === typeof i.componentDidCatch &&
            (e.callback = function () {
              Sl(t, n, u),
                "function" !== typeof r &&
                  (null === Ls ? (Ls = new Set([this])) : Ls.add(this));
              var e = u.stack;
              this.componentDidCatch(u.value, {
                componentStack: null !== e ? e : "",
              });
            });
        }
        var Tl = Error(i(461)),
          Ol = !1;
        function Il(e, t, n, u) {
          t.child = null === e ? Do(t, null, n, u) : ho(t, e.child, n, u);
        }
        function Nl(e, t, n, u, r) {
          n = n.render;
          var o = t.ref;
          if ("ref" in u) {
            var i = {};
            for (var l in u) "ref" !== l && (i[l] = u[l]);
          } else i = u;
          return (
            Pr(t),
            (u = ti(e, t, n, i, o, r)),
            (l = oi()),
            null === e || Ol
              ? (dr && l && ir(t), (t.flags |= 1), Il(e, t, u, r), t.child)
              : (ii(e, t, r), ra(e, t, r))
          );
        }
        function Ll(e, t, n, u, r) {
          if (null === e) {
            var o = n.type;
            return "function" !== typeof o ||
              Mu(o) ||
              void 0 !== o.defaultProps ||
              null !== n.compare
              ? (((e = Hu(n.type, null, u, t, t.mode, r)).ref = t.ref),
                (e.return = t),
                (t.child = e))
              : ((t.tag = 15), (t.type = o), Rl(e, t, o, u, r));
          }
          if (((o = e.child), !oa(e, r))) {
            var i = o.memoizedProps;
            if (
              (n = null !== (n = n.compare) ? n : Zn)(i, u) &&
              e.ref === t.ref
            )
              return ra(e, t, r);
          }
          return (
            (t.flags |= 1),
            ((e = ju(o, u)).ref = t.ref),
            (e.return = t),
            (t.child = e)
          );
        }
        function Rl(e, t, n, u, r) {
          if (null !== e) {
            var o = e.memoizedProps;
            if (Zn(o, u) && e.ref === t.ref) {
              if (((Ol = !1), (t.pendingProps = u = o), !oa(e, r)))
                return (t.lanes = e.lanes), ra(e, t, r);
              0 !== (131072 & e.flags) && (Ol = !0);
            }
          }
          return Vl(e, t, n, u, r);
        }
        function zl(e, t, n, u) {
          var r = u.children,
            o = null !== e ? e.memoizedState : null;
          if (
            (null === e &&
              null === t.stateNode &&
              (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null,
              }),
            "hidden" === u.mode)
          ) {
            if (0 !== (128 & t.flags)) {
              if (((o = null !== o ? o.baseLanes | n : n), null !== e)) {
                for (u = t.child = e.child, r = 0; null !== u; )
                  (r = r | u.lanes | u.childLanes), (u = u.sibling);
                u = r & ~o;
              } else (u = 0), (t.child = null);
              return jl(e, t, o, n, u);
            }
            if (0 === (536870912 & n))
              return (
                (u = t.lanes = 536870912),
                jl(e, t, null !== o ? o.baseLanes | n : n, n, u)
              );
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
              null !== e && Xr(0, null !== o ? o.cachePool : null),
              null !== o ? _o(t, o) : Po(),
              Ro(t);
          } else
            null !== o
              ? (Xr(0, o.cachePool), _o(t, o), zo(), (t.memoizedState = null))
              : (null !== e && Xr(0, null), Po(), zo());
          return Il(e, t, r, n), t.child;
        }
        function Ml(e, t) {
          return (
            (null !== e && 22 === e.tag) ||
              null !== t.stateNode ||
              (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null,
              }),
            t.sibling
          );
        }
        function jl(e, t, n, u, r) {
          var o = Kr();
          return (
            (o = null === o ? null : { parent: zr._currentValue, pool: o }),
            (t.memoizedState = { baseLanes: n, cachePool: o }),
            null !== e && Xr(0, null),
            Po(),
            Ro(t),
            null !== e && Br(e, t, u, !0),
            (t.childLanes = r),
            null
          );
        }
        function Ul(e, t) {
          return (
            ((t = Zl({ mode: t.mode, children: t.children }, e.mode)).ref =
              e.ref),
            (e.child = t),
            (t.return = e),
            t
          );
        }
        function Hl(e, t, n) {
          return (
            ho(t, e.child, null, n),
            ((e = Ul(t, t.pendingProps)).flags |= 2),
            Mo(t),
            (t.memoizedState = null),
            e
          );
        }
        function ql(e, t) {
          var n = t.ref;
          if (null === n) null !== e && null !== e.ref && (t.flags |= 4194816);
          else {
            if ("function" !== typeof n && "object" !== typeof n)
              throw Error(i(284));
            (null !== e && e.ref === n) || (t.flags |= 4194816);
          }
        }
        function Vl(e, t, n, u, r) {
          return (
            Pr(t),
            (n = ti(e, t, n, u, void 0, r)),
            (u = oi()),
            null === e || Ol
              ? (dr && u && ir(t), (t.flags |= 1), Il(e, t, n, r), t.child)
              : (ii(e, t, r), ra(e, t, r))
          );
        }
        function Wl(e, t, n, u, r, o) {
          return (
            Pr(t),
            (t.updateQueue = null),
            (n = ui(t, u, n, r)),
            ni(e),
            (u = oi()),
            null === e || Ol
              ? (dr && u && ir(t), (t.flags |= 1), Il(e, t, n, o), t.child)
              : (ii(e, t, o), ra(e, t, o))
          );
        }
        function $l(e, t, n, u, r) {
          if ((Pr(t), null === t.stateNode)) {
            var o = Lu,
              i = n.contextType;
            "object" === typeof i && null !== i && (o = Tr(i)),
              (o = new n(u, o)),
              (t.memoizedState =
                null !== o.state && void 0 !== o.state ? o.state : null),
              (o.updater = Fl),
              (t.stateNode = o),
              (o._reactInternals = t),
              ((o = t.stateNode).props = u),
              (o.state = t.memoizedState),
              (o.refs = {}),
              go(t),
              (i = n.contextType),
              (o.context = "object" === typeof i && null !== i ? Tr(i) : Lu),
              (o.state = t.memoizedState),
              "function" === typeof (i = n.getDerivedStateFromProps) &&
                (vl(t, n, i, u), (o.state = t.memoizedState)),
              "function" === typeof n.getDerivedStateFromProps ||
                "function" === typeof o.getSnapshotBeforeUpdate ||
                ("function" !== typeof o.UNSAFE_componentWillMount &&
                  "function" !== typeof o.componentWillMount) ||
                ((i = o.state),
                "function" === typeof o.componentWillMount &&
                  o.componentWillMount(),
                "function" === typeof o.UNSAFE_componentWillMount &&
                  o.UNSAFE_componentWillMount(),
                i !== o.state && Fl.enqueueReplaceState(o, o.state, null),
                wo(t, u, o, r),
                Ao(),
                (o.state = t.memoizedState)),
              "function" === typeof o.componentDidMount && (t.flags |= 4194308),
              (u = !0);
          } else if (null === e) {
            o = t.stateNode;
            var l = t.memoizedProps,
              a = bl(n, l);
            o.props = a;
            var s = o.context,
              c = n.contextType;
            (i = Lu), "object" === typeof c && null !== c && (i = Tr(c));
            var d = n.getDerivedStateFromProps;
            (c =
              "function" === typeof d ||
              "function" === typeof o.getSnapshotBeforeUpdate),
              (l = t.pendingProps !== l),
              c ||
                ("function" !== typeof o.UNSAFE_componentWillReceiveProps &&
                  "function" !== typeof o.componentWillReceiveProps) ||
                ((l || s !== i) && El(t, o, u, i)),
              (mo = !1);
            var f = t.memoizedState;
            (o.state = f),
              wo(t, u, o, r),
              Ao(),
              (s = t.memoizedState),
              l || f !== s || mo
                ? ("function" === typeof d &&
                    (vl(t, n, d, u), (s = t.memoizedState)),
                  (a = mo || Cl(t, n, a, u, f, s, i))
                    ? (c ||
                        ("function" !== typeof o.UNSAFE_componentWillMount &&
                          "function" !== typeof o.componentWillMount) ||
                        ("function" === typeof o.componentWillMount &&
                          o.componentWillMount(),
                        "function" === typeof o.UNSAFE_componentWillMount &&
                          o.UNSAFE_componentWillMount()),
                      "function" === typeof o.componentDidMount &&
                        (t.flags |= 4194308))
                    : ("function" === typeof o.componentDidMount &&
                        (t.flags |= 4194308),
                      (t.memoizedProps = u),
                      (t.memoizedState = s)),
                  (o.props = u),
                  (o.state = s),
                  (o.context = i),
                  (u = a))
                : ("function" === typeof o.componentDidMount &&
                    (t.flags |= 4194308),
                  (u = !1));
          } else {
            (o = t.stateNode),
              yo(e, t),
              (c = bl(n, (i = t.memoizedProps))),
              (o.props = c),
              (d = t.pendingProps),
              (f = o.context),
              (s = n.contextType),
              (a = Lu),
              "object" === typeof s && null !== s && (a = Tr(s)),
              (s =
                "function" === typeof (l = n.getDerivedStateFromProps) ||
                "function" === typeof o.getSnapshotBeforeUpdate) ||
                ("function" !== typeof o.UNSAFE_componentWillReceiveProps &&
                  "function" !== typeof o.componentWillReceiveProps) ||
                ((i !== d || f !== a) && El(t, o, u, a)),
              (mo = !1),
              (f = t.memoizedState),
              (o.state = f),
              wo(t, u, o, r),
              Ao();
            var p = t.memoizedState;
            i !== d ||
            f !== p ||
            mo ||
            (null !== e && null !== e.dependencies && _r(e.dependencies))
              ? ("function" === typeof l &&
                  (vl(t, n, l, u), (p = t.memoizedState)),
                (c =
                  mo ||
                  Cl(t, n, c, u, f, p, a) ||
                  (null !== e && null !== e.dependencies && _r(e.dependencies)))
                  ? (s ||
                      ("function" !== typeof o.UNSAFE_componentWillUpdate &&
                        "function" !== typeof o.componentWillUpdate) ||
                      ("function" === typeof o.componentWillUpdate &&
                        o.componentWillUpdate(u, p, a),
                      "function" === typeof o.UNSAFE_componentWillUpdate &&
                        o.UNSAFE_componentWillUpdate(u, p, a)),
                    "function" === typeof o.componentDidUpdate &&
                      (t.flags |= 4),
                    "function" === typeof o.getSnapshotBeforeUpdate &&
                      (t.flags |= 1024))
                  : ("function" !== typeof o.componentDidUpdate ||
                      (i === e.memoizedProps && f === e.memoizedState) ||
                      (t.flags |= 4),
                    "function" !== typeof o.getSnapshotBeforeUpdate ||
                      (i === e.memoizedProps && f === e.memoizedState) ||
                      (t.flags |= 1024),
                    (t.memoizedProps = u),
                    (t.memoizedState = p)),
                (o.props = u),
                (o.state = p),
                (o.context = a),
                (u = c))
              : ("function" !== typeof o.componentDidUpdate ||
                  (i === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 4),
                "function" !== typeof o.getSnapshotBeforeUpdate ||
                  (i === e.memoizedProps && f === e.memoizedState) ||
                  (t.flags |= 1024),
                (u = !1));
          }
          return (
            (o = u),
            ql(e, t),
            (u = 0 !== (128 & t.flags)),
            o || u
              ? ((o = t.stateNode),
                (n =
                  u && "function" !== typeof n.getDerivedStateFromError
                    ? null
                    : o.render()),
                (t.flags |= 1),
                null !== e && u
                  ? ((t.child = ho(t, e.child, null, r)),
                    (t.child = ho(t, null, n, r)))
                  : Il(e, t, n, r),
                (t.memoizedState = o.state),
                (e = t.child))
              : (e = ra(e, t, r)),
            e
          );
        }
        function Ql(e, t, n, u) {
          return vr(), (t.flags |= 256), Il(e, t, n, u), t.child;
        }
        var Kl = {
          dehydrated: null,
          treeContext: null,
          retryLane: 0,
          hydrationErrors: null,
        };
        function Xl(e) {
          return { baseLanes: e, cachePool: Yr() };
        }
        function Yl(e, t, n) {
          return (e = null !== e ? e.childLanes & ~n : 0), t && (e |= xs), e;
        }
        function Jl(e, t, n) {
          var u,
            r = t.pendingProps,
            o = !1,
            l = 0 !== (128 & t.flags);
          if (
            ((u = l) ||
              (u =
                (null === e || null !== e.memoizedState) &&
                0 !== (2 & jo.current)),
            u && ((o = !0), (t.flags &= -129)),
            (u = 0 !== (32 & t.flags)),
            (t.flags &= -33),
            null === e)
          ) {
            if (dr) {
              if (
                (o ? No(t) : zo(),
                (e = cr)
                  ? null !==
                      (e =
                        null !== (e = _d(e, pr)) && "&" !== e.data
                          ? e
                          : null) &&
                    ((t.memoizedState = {
                      dehydrated: e,
                      treeContext:
                        null !== tr ? { id: nr, overflow: ur } : null,
                      retryLane: 536870912,
                      hydrationErrors: null,
                    }),
                    ((n = Wu(e)).return = t),
                    (t.child = n),
                    (sr = t),
                    (cr = null))
                  : (e = null),
                null === e)
              )
                throw Dr(t);
              return Td(e) ? (t.lanes = 32) : (t.lanes = 536870912), null;
            }
            var a = r.children;
            return (
              (r = r.fallback),
              o
                ? (zo(),
                  (a = Zl({ mode: "hidden", children: a }, (o = t.mode))),
                  (r = qu(r, o, n, null)),
                  (a.return = t),
                  (r.return = t),
                  (a.sibling = r),
                  (t.child = a),
                  ((r = t.child).memoizedState = Xl(n)),
                  (r.childLanes = Yl(e, u, n)),
                  (t.memoizedState = Kl),
                  Ml(null, r))
                : (No(t), Gl(t, a))
            );
          }
          var s = e.memoizedState;
          if (null !== s && null !== (a = s.dehydrated)) {
            if (l)
              256 & t.flags
                ? (No(t), (t.flags &= -257), (t = ea(e, t, n)))
                : null !== t.memoizedState
                ? (zo(), (t.child = e.child), (t.flags |= 128), (t = null))
                : (zo(),
                  (a = r.fallback),
                  (o = t.mode),
                  (r = Zl({ mode: "visible", children: r.children }, o)),
                  ((a = qu(a, o, n, null)).flags |= 2),
                  (r.return = t),
                  (a.return = t),
                  (r.sibling = a),
                  (t.child = r),
                  ho(t, e.child, null, n),
                  ((r = t.child).memoizedState = Xl(n)),
                  (r.childLanes = Yl(e, u, n)),
                  (t.memoizedState = Kl),
                  (t = Ml(null, r)));
            else if ((No(t), Td(a))) {
              if ((u = a.nextSibling && a.nextSibling.dataset)) var c = u.dgst;
              (u = c),
                ((r = Error(i(419))).stack = ""),
                (r.digest = u),
                Cr({ value: r, source: null, stack: null }),
                (t = ea(e, t, n));
            } else if (
              (Ol || Br(e, t, n, !1), (u = 0 !== (n & e.childLanes)), Ol || u)
            ) {
              if (
                null !== (u = hs) &&
                0 !== (r = Ne(u, n)) &&
                r !== s.retryLane
              )
                throw ((s.retryLane = r), Ou(e, r), Ks(u, e, r), Tl);
              Pd(a) || ic(), (t = ea(e, t, n));
            } else
              Pd(a)
                ? ((t.flags |= 192), (t.child = e.child), (t = null))
                : ((e = s.treeContext),
                  (cr = Od(a.nextSibling)),
                  (sr = t),
                  (dr = !0),
                  (fr = null),
                  (pr = !1),
                  null !== e && ar(t, e),
                  ((t = Gl(t, r.children)).flags |= 4096));
            return t;
          }
          return o
            ? (zo(),
              (a = r.fallback),
              (o = t.mode),
              (c = (s = e.child).sibling),
              ((r = ju(s, {
                mode: "hidden",
                children: r.children,
              })).subtreeFlags = 65011712 & s.subtreeFlags),
              null !== c
                ? (a = ju(c, a))
                : ((a = qu(a, o, n, null)).flags |= 2),
              (a.return = t),
              (r.return = t),
              (r.sibling = a),
              (t.child = r),
              Ml(null, r),
              (r = t.child),
              null === (a = e.child.memoizedState)
                ? (a = Xl(n))
                : (null !== (o = a.cachePool)
                    ? ((s = zr._currentValue),
                      (o = o.parent !== s ? { parent: s, pool: s } : o))
                    : (o = Yr()),
                  (a = { baseLanes: a.baseLanes | n, cachePool: o })),
              (r.memoizedState = a),
              (r.childLanes = Yl(e, u, n)),
              (t.memoizedState = Kl),
              Ml(e.child, r))
            : (No(t),
              (e = (n = e.child).sibling),
              ((n = ju(n, { mode: "visible", children: r.children })).return =
                t),
              (n.sibling = null),
              null !== e &&
                (null === (u = t.deletions)
                  ? ((t.deletions = [e]), (t.flags |= 16))
                  : u.push(e)),
              (t.child = n),
              (t.memoizedState = null),
              n);
        }
        function Gl(e, t) {
          return (
            ((t = Zl({ mode: "visible", children: t }, e.mode)).return = e),
            (e.child = t)
          );
        }
        function Zl(e, t) {
          return ((e = zu(22, e, null, t)).lanes = 0), e;
        }
        function ea(e, t, n) {
          return (
            ho(t, e.child, null, n),
            ((e = Gl(t, t.pendingProps.children)).flags |= 2),
            (t.memoizedState = null),
            e
          );
        }
        function ta(e, t, n) {
          e.lanes |= t;
          var u = e.alternate;
          null !== u && (u.lanes |= t), xr(e.return, t, n);
        }
        function na(e, t, n, u, r, o) {
          var i = e.memoizedState;
          null === i
            ? (e.memoizedState = {
                isBackwards: t,
                rendering: null,
                renderingStartTime: 0,
                last: u,
                tail: n,
                tailMode: r,
                treeForkCount: o,
              })
            : ((i.isBackwards = t),
              (i.rendering = null),
              (i.renderingStartTime = 0),
              (i.last = u),
              (i.tail = n),
              (i.tailMode = r),
              (i.treeForkCount = o));
        }
        function ua(e, t, n) {
          var u = t.pendingProps,
            r = u.revealOrder,
            o = u.tail;
          u = u.children;
          var i = jo.current,
            l = 0 !== (2 & i);
          if (
            (l ? ((i = (1 & i) | 2), (t.flags |= 128)) : (i &= 1),
            U(jo, i),
            Il(e, t, u, n),
            (u = dr ? Gu : 0),
            !l && null !== e && 0 !== (128 & e.flags))
          )
            e: for (e = t.child; null !== e; ) {
              if (13 === e.tag) null !== e.memoizedState && ta(e, n, t);
              else if (19 === e.tag) ta(e, n, t);
              else if (null !== e.child) {
                (e.child.return = e), (e = e.child);
                continue;
              }
              if (e === t) break e;
              for (; null === e.sibling; ) {
                if (null === e.return || e.return === t) break e;
                e = e.return;
              }
              (e.sibling.return = e.return), (e = e.sibling);
            }
          switch (r) {
            case "forwards":
              for (n = t.child, r = null; null !== n; )
                null !== (e = n.alternate) && null === Uo(e) && (r = n),
                  (n = n.sibling);
              null === (n = r)
                ? ((r = t.child), (t.child = null))
                : ((r = n.sibling), (n.sibling = null)),
                na(t, !1, r, n, o, u);
              break;
            case "backwards":
            case "unstable_legacy-backwards":
              for (n = null, r = t.child, t.child = null; null !== r; ) {
                if (null !== (e = r.alternate) && null === Uo(e)) {
                  t.child = r;
                  break;
                }
                (e = r.sibling), (r.sibling = n), (n = r), (r = e);
              }
              na(t, !0, n, null, o, u);
              break;
            case "together":
              na(t, !1, null, null, void 0, u);
              break;
            default:
              t.memoizedState = null;
          }
          return t.child;
        }
        function ra(e, t, n) {
          if (
            (null !== e && (t.dependencies = e.dependencies),
            (As |= t.lanes),
            0 === (n & t.childLanes))
          ) {
            if (null === e) return null;
            if ((Br(e, t, n, !1), 0 === (n & t.childLanes))) return null;
          }
          if (null !== e && t.child !== e.child) throw Error(i(153));
          if (null !== t.child) {
            for (
              n = ju((e = t.child), e.pendingProps), t.child = n, n.return = t;
              null !== e.sibling;

            )
              (e = e.sibling),
                ((n = n.sibling = ju(e, e.pendingProps)).return = t);
            n.sibling = null;
          }
          return t.child;
        }
        function oa(e, t) {
          return (
            0 !== (e.lanes & t) || !(null === (e = e.dependencies) || !_r(e))
          );
        }
        function ia(e, t, n) {
          if (null !== e)
            if (e.memoizedProps !== t.pendingProps) Ol = !0;
            else {
              if (!oa(e, n) && 0 === (128 & t.flags))
                return (
                  (Ol = !1),
                  (function (e, t, n) {
                    switch (t.tag) {
                      case 3:
                        K(t, t.stateNode.containerInfo),
                          wr(0, zr, e.memoizedState.cache),
                          vr();
                        break;
                      case 27:
                      case 5:
                        Y(t);
                        break;
                      case 4:
                        K(t, t.stateNode.containerInfo);
                        break;
                      case 10:
                        wr(0, t.type, t.memoizedProps.value);
                        break;
                      case 31:
                        if (null !== t.memoizedState)
                          return (t.flags |= 128), Lo(t), null;
                        break;
                      case 13:
                        var u = t.memoizedState;
                        if (null !== u)
                          return null !== u.dehydrated
                            ? (No(t), (t.flags |= 128), null)
                            : 0 !== (n & t.child.childLanes)
                            ? Jl(e, t, n)
                            : (No(t),
                              null !== (e = ra(e, t, n)) ? e.sibling : null);
                        No(t);
                        break;
                      case 19:
                        var r = 0 !== (128 & e.flags);
                        if (
                          ((u = 0 !== (n & t.childLanes)) ||
                            (Br(e, t, n, !1), (u = 0 !== (n & t.childLanes))),
                          r)
                        ) {
                          if (u) return ua(e, t, n);
                          t.flags |= 128;
                        }
                        if (
                          (null !== (r = t.memoizedState) &&
                            ((r.rendering = null),
                            (r.tail = null),
                            (r.lastEffect = null)),
                          U(jo, jo.current),
                          u)
                        )
                          break;
                        return null;
                      case 22:
                        return (t.lanes = 0), zl(e, t, n, t.pendingProps);
                      case 24:
                        wr(0, zr, e.memoizedState.cache);
                    }
                    return ra(e, t, n);
                  })(e, t, n)
                );
              Ol = 0 !== (131072 & e.flags);
            }
          else (Ol = !1), dr && 0 !== (1048576 & t.flags) && or(t, Gu, t.index);
          switch (((t.lanes = 0), t.tag)) {
            case 16:
              e: {
                var u = t.pendingProps;
                if (
                  ((e = uo(t.elementType)),
                  (t.type = e),
                  "function" !== typeof e)
                ) {
                  if (void 0 !== e && null !== e) {
                    var r = e.$$typeof;
                    if (r === E) {
                      (t.tag = 11), (t = Nl(null, t, e, u, n));
                      break e;
                    }
                    if (r === w) {
                      (t.tag = 14), (t = Ll(null, t, e, u, n));
                      break e;
                    }
                  }
                  throw ((t = T(e) || e), Error(i(306, t, "")));
                }
                Mu(e)
                  ? ((u = bl(e, u)), (t.tag = 1), (t = $l(null, t, e, u, n)))
                  : ((t.tag = 0), (t = Vl(null, t, e, u, n)));
              }
              return t;
            case 0:
              return Vl(e, t, t.type, t.pendingProps, n);
            case 1:
              return $l(e, t, (u = t.type), (r = bl(u, t.pendingProps)), n);
            case 3:
              e: {
                if ((K(t, t.stateNode.containerInfo), null === e))
                  throw Error(i(387));
                u = t.pendingProps;
                var o = t.memoizedState;
                (r = o.element), yo(e, t), wo(t, u, null, n);
                var l = t.memoizedState;
                if (
                  ((u = l.cache),
                  wr(0, zr, u),
                  u !== o.cache && Sr(t, [zr], n, !0),
                  Ao(),
                  (u = l.element),
                  o.isDehydrated)
                ) {
                  if (
                    ((o = { element: u, isDehydrated: !1, cache: l.cache }),
                    (t.updateQueue.baseState = o),
                    (t.memoizedState = o),
                    256 & t.flags)
                  ) {
                    t = Ql(e, t, u, n);
                    break e;
                  }
                  if (u !== r) {
                    Cr((r = Ku(Error(i(424)), t))), (t = Ql(e, t, u, n));
                    break e;
                  }
                  if (9 === (e = t.stateNode.containerInfo).nodeType)
                    e = e.body;
                  else e = "HTML" === e.nodeName ? e.ownerDocument.body : e;
                  for (
                    cr = Od(e.firstChild),
                      sr = t,
                      dr = !0,
                      fr = null,
                      pr = !0,
                      n = Do(t, null, u, n),
                      t.child = n;
                    n;

                  )
                    (n.flags = (-3 & n.flags) | 4096), (n = n.sibling);
                } else {
                  if ((vr(), u === r)) {
                    t = ra(e, t, n);
                    break e;
                  }
                  Il(e, t, u, n);
                }
                t = t.child;
              }
              return t;
            case 26:
              return (
                ql(e, t),
                null === e
                  ? (n = Wd(t.type, null, t.pendingProps, null))
                    ? (t.memoizedState = n)
                    : dr ||
                      ((n = t.type),
                      (e = t.pendingProps),
                      ((u = md($.current).createElement(n))[Ue] = t),
                      (u[He] = e),
                      fd(u, n, e),
                      et(u),
                      (t.stateNode = u))
                  : (t.memoizedState = Wd(
                      t.type,
                      e.memoizedProps,
                      t.pendingProps,
                      e.memoizedState
                    )),
                null
              );
            case 27:
              return (
                Y(t),
                null === e &&
                  dr &&
                  ((u = t.stateNode = Rd(t.type, t.pendingProps, $.current)),
                  (sr = t),
                  (pr = !0),
                  (r = cr),
                  kd(t.type) ? ((Id = r), (cr = Od(u.firstChild))) : (cr = r)),
                Il(e, t, t.pendingProps.children, n),
                ql(e, t),
                null === e && (t.flags |= 4194304),
                t.child
              );
            case 5:
              return (
                null === e &&
                  dr &&
                  ((r = u = cr) &&
                    (null !==
                    (u = (function (e, t, n, u) {
                      for (; 1 === e.nodeType; ) {
                        var r = n;
                        if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                          if (
                            !u &&
                            ("INPUT" !== e.nodeName || "hidden" !== e.type)
                          )
                            break;
                        } else if (u) {
                          if (!e[Ke])
                            switch (t) {
                              case "meta":
                                if (!e.hasAttribute("itemprop")) break;
                                return e;
                              case "link":
                                if (
                                  "stylesheet" ===
                                    (o = e.getAttribute("rel")) &&
                                  e.hasAttribute("data-precedence")
                                )
                                  break;
                                if (
                                  o !== r.rel ||
                                  e.getAttribute("href") !==
                                    (null == r.href || "" === r.href
                                      ? null
                                      : r.href) ||
                                  e.getAttribute("crossorigin") !==
                                    (null == r.crossOrigin
                                      ? null
                                      : r.crossOrigin) ||
                                  e.getAttribute("title") !==
                                    (null == r.title ? null : r.title)
                                )
                                  break;
                                return e;
                              case "style":
                                if (e.hasAttribute("data-precedence")) break;
                                return e;
                              case "script":
                                if (
                                  ((o = e.getAttribute("src")) !==
                                    (null == r.src ? null : r.src) ||
                                    e.getAttribute("type") !==
                                      (null == r.type ? null : r.type) ||
                                    e.getAttribute("crossorigin") !==
                                      (null == r.crossOrigin
                                        ? null
                                        : r.crossOrigin)) &&
                                  o &&
                                  e.hasAttribute("async") &&
                                  !e.hasAttribute("itemprop")
                                )
                                  break;
                                return e;
                              default:
                                return e;
                            }
                        } else {
                          if ("input" !== t || "hidden" !== e.type) return e;
                          var o = null == r.name ? null : "" + r.name;
                          if (
                            "hidden" === r.type &&
                            e.getAttribute("name") === o
                          )
                            return e;
                        }
                        if (null === (e = Od(e.nextSibling))) break;
                      }
                      return null;
                    })(u, t.type, t.pendingProps, pr))
                      ? ((t.stateNode = u),
                        (sr = t),
                        (cr = Od(u.firstChild)),
                        (pr = !1),
                        (r = !0))
                      : (r = !1)),
                  r || Dr(t)),
                Y(t),
                (r = t.type),
                (o = t.pendingProps),
                (l = null !== e ? e.memoizedProps : null),
                (u = o.children),
                vd(r, o)
                  ? (u = null)
                  : null !== l && vd(r, l) && (t.flags |= 32),
                null !== t.memoizedState &&
                  ((r = ti(e, t, ri, null, null, n)), (df._currentValue = r)),
                ql(e, t),
                Il(e, t, u, n),
                t.child
              );
            case 6:
              return (
                null === e &&
                  dr &&
                  ((e = n = cr) &&
                    (null !==
                    (n = (function (e, t, n) {
                      if ("" === t) return null;
                      for (; 3 !== e.nodeType; ) {
                        if (
                          (1 !== e.nodeType ||
                            "INPUT" !== e.nodeName ||
                            "hidden" !== e.type) &&
                          !n
                        )
                          return null;
                        if (null === (e = Od(e.nextSibling))) return null;
                      }
                      return e;
                    })(n, t.pendingProps, pr))
                      ? ((t.stateNode = n), (sr = t), (cr = null), (e = !0))
                      : (e = !1)),
                  e || Dr(t)),
                null
              );
            case 13:
              return Jl(e, t, n);
            case 4:
              return (
                K(t, t.stateNode.containerInfo),
                (u = t.pendingProps),
                null === e ? (t.child = ho(t, null, u, n)) : Il(e, t, u, n),
                t.child
              );
            case 11:
              return Nl(e, t, t.type, t.pendingProps, n);
            case 7:
              return Il(e, t, t.pendingProps, n), t.child;
            case 8:
            case 12:
              return Il(e, t, t.pendingProps.children, n), t.child;
            case 10:
              return (
                (u = t.pendingProps),
                wr(0, t.type, u.value),
                Il(e, t, u.children, n),
                t.child
              );
            case 9:
              return (
                (r = t.type._context),
                (u = t.pendingProps.children),
                Pr(t),
                (u = u((r = Tr(r)))),
                (t.flags |= 1),
                Il(e, t, u, n),
                t.child
              );
            case 14:
              return Ll(e, t, t.type, t.pendingProps, n);
            case 15:
              return Rl(e, t, t.type, t.pendingProps, n);
            case 19:
              return ua(e, t, n);
            case 31:
              return (function (e, t, n) {
                var u = t.pendingProps,
                  r = 0 !== (128 & t.flags);
                if (((t.flags &= -129), null === e)) {
                  if (dr) {
                    if ("hidden" === u.mode)
                      return (e = Ul(t, u)), (t.lanes = 536870912), Ml(null, e);
                    if (
                      (Lo(t),
                      (e = cr)
                        ? null !==
                            (e =
                              null !== (e = _d(e, pr)) && "&" === e.data
                                ? e
                                : null) &&
                          ((t.memoizedState = {
                            dehydrated: e,
                            treeContext:
                              null !== tr ? { id: nr, overflow: ur } : null,
                            retryLane: 536870912,
                            hydrationErrors: null,
                          }),
                          ((n = Wu(e)).return = t),
                          (t.child = n),
                          (sr = t),
                          (cr = null))
                        : (e = null),
                      null === e)
                    )
                      throw Dr(t);
                    return (t.lanes = 536870912), null;
                  }
                  return Ul(t, u);
                }
                var o = e.memoizedState;
                if (null !== o) {
                  var l = o.dehydrated;
                  if ((Lo(t), r))
                    if (256 & t.flags) (t.flags &= -257), (t = Hl(e, t, n));
                    else {
                      if (null === t.memoizedState) throw Error(i(558));
                      (t.child = e.child), (t.flags |= 128), (t = null);
                    }
                  else if (
                    (Ol || Br(e, t, n, !1),
                    (r = 0 !== (n & e.childLanes)),
                    Ol || r)
                  ) {
                    if (
                      null !== (u = hs) &&
                      0 !== (l = Ne(u, n)) &&
                      l !== o.retryLane
                    )
                      throw ((o.retryLane = l), Ou(e, l), Ks(u, e, l), Tl);
                    ic(), (t = Hl(e, t, n));
                  } else
                    (e = o.treeContext),
                      (cr = Od(l.nextSibling)),
                      (sr = t),
                      (dr = !0),
                      (fr = null),
                      (pr = !1),
                      null !== e && ar(t, e),
                      ((t = Ul(t, u)).flags |= 4096);
                  return t;
                }
                return (
                  ((e = ju(e.child, {
                    mode: u.mode,
                    children: u.children,
                  })).ref = t.ref),
                  (t.child = e),
                  (e.return = t),
                  e
                );
              })(e, t, n);
            case 22:
              return zl(e, t, n, t.pendingProps);
            case 24:
              return (
                Pr(t),
                (u = Tr(zr)),
                null === e
                  ? (null === (r = Kr()) &&
                      ((r = hs),
                      (o = Mr()),
                      (r.pooledCache = o),
                      o.refCount++,
                      null !== o && (r.pooledCacheLanes |= n),
                      (r = o)),
                    (t.memoizedState = { parent: u, cache: r }),
                    go(t),
                    wr(0, zr, r))
                  : (0 !== (e.lanes & n) &&
                      (yo(e, t), wo(t, null, null, n), Ao()),
                    (r = e.memoizedState),
                    (o = t.memoizedState),
                    r.parent !== u
                      ? ((r = { parent: u, cache: u }),
                        (t.memoizedState = r),
                        0 === t.lanes &&
                          (t.memoizedState = t.updateQueue.baseState = r),
                        wr(0, zr, u))
                      : ((u = o.cache),
                        wr(0, zr, u),
                        u !== r.cache && Sr(t, [zr], n, !0))),
                Il(e, t, t.pendingProps.children, n),
                t.child
              );
            case 29:
              throw t.pendingProps;
          }
          throw Error(i(156, t.tag));
        }
        function la(e) {
          e.flags |= 4;
        }
        function aa(e, t, n, u, r) {
          if (((t = 0 !== (32 & e.mode)) && (t = !1), t)) {
            if (((e.flags |= 16777216), (335544128 & r) === r))
              if (e.stateNode.complete) e.flags |= 8192;
              else {
                if (!uc()) throw ((ro = eo), Gr);
                e.flags |= 8192;
              }
          } else e.flags &= -16777217;
        }
        function sa(e, t) {
          if ("stylesheet" !== t.type || 0 !== (4 & t.state.loading))
            e.flags &= -16777217;
          else if (((e.flags |= 16777216), !rf(t))) {
            if (!uc()) throw ((ro = eo), Gr);
            e.flags |= 8192;
          }
        }
        function ca(e, t) {
          null !== t && (e.flags |= 4),
            16384 & e.flags &&
              ((t = 22 !== e.tag ? _e() : 536870912),
              (e.lanes |= t),
              (Ss |= t));
        }
        function da(e, t) {
          if (!dr)
            switch (e.tailMode) {
              case "hidden":
                t = e.tail;
                for (var n = null; null !== t; )
                  null !== t.alternate && (n = t), (t = t.sibling);
                null === n ? (e.tail = null) : (n.sibling = null);
                break;
              case "collapsed":
                n = e.tail;
                for (var u = null; null !== n; )
                  null !== n.alternate && (u = n), (n = n.sibling);
                null === u
                  ? t || null === e.tail
                    ? (e.tail = null)
                    : (e.tail.sibling = null)
                  : (u.sibling = null);
            }
        }
        function fa(e) {
          var t = null !== e.alternate && e.alternate.child === e.child,
            n = 0,
            u = 0;
          if (t)
            for (var r = e.child; null !== r; )
              (n |= r.lanes | r.childLanes),
                (u |= 65011712 & r.subtreeFlags),
                (u |= 65011712 & r.flags),
                (r.return = e),
                (r = r.sibling);
          else
            for (r = e.child; null !== r; )
              (n |= r.lanes | r.childLanes),
                (u |= r.subtreeFlags),
                (u |= r.flags),
                (r.return = e),
                (r = r.sibling);
          return (e.subtreeFlags |= u), (e.childLanes = n), t;
        }
        function pa(e, t, n) {
          var u = t.pendingProps;
          switch ((lr(t), t.tag)) {
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
            case 1:
              return fa(t), null;
            case 3:
              return (
                (n = t.stateNode),
                (u = null),
                null !== e && (u = e.memoizedState.cache),
                t.memoizedState.cache !== u && (t.flags |= 2048),
                kr(zr),
                X(),
                n.pendingContext &&
                  ((n.context = n.pendingContext), (n.pendingContext = null)),
                (null !== e && null !== e.child) ||
                  (yr(t)
                    ? la(t)
                    : null === e ||
                      (e.memoizedState.isDehydrated && 0 === (256 & t.flags)) ||
                      ((t.flags |= 1024), Fr())),
                fa(t),
                null
              );
            case 26:
              var r = t.type,
                o = t.memoizedState;
              return (
                null === e
                  ? (la(t),
                    null !== o ? (fa(t), sa(t, o)) : (fa(t), aa(t, r, 0, 0, n)))
                  : o
                  ? o !== e.memoizedState
                    ? (la(t), fa(t), sa(t, o))
                    : (fa(t), (t.flags &= -16777217))
                  : ((e = e.memoizedProps) !== u && la(t),
                    fa(t),
                    aa(t, r, 0, 0, n)),
                null
              );
            case 27:
              if (
                (J(t),
                (n = $.current),
                (r = t.type),
                null !== e && null != t.stateNode)
              )
                e.memoizedProps !== u && la(t);
              else {
                if (!u) {
                  if (null === t.stateNode) throw Error(i(166));
                  return fa(t), null;
                }
                (e = V.current),
                  yr(t) ? mr(t) : ((e = Rd(r, u, n)), (t.stateNode = e), la(t));
              }
              return fa(t), null;
            case 5:
              if ((J(t), (r = t.type), null !== e && null != t.stateNode))
                e.memoizedProps !== u && la(t);
              else {
                if (!u) {
                  if (null === t.stateNode) throw Error(i(166));
                  return fa(t), null;
                }
                if (((o = V.current), yr(t))) mr(t);
                else {
                  var l = md($.current);
                  switch (o) {
                    case 1:
                      o = l.createElementNS("http://www.w3.org/2000/svg", r);
                      break;
                    case 2:
                      o = l.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        r
                      );
                      break;
                    default:
                      switch (r) {
                        case "svg":
                          o = l.createElementNS(
                            "http://www.w3.org/2000/svg",
                            r
                          );
                          break;
                        case "math":
                          o = l.createElementNS(
                            "http://www.w3.org/1998/Math/MathML",
                            r
                          );
                          break;
                        case "script":
                          ((o = l.createElement("div")).innerHTML =
                            "<script></script>"),
                            (o = o.removeChild(o.firstChild));
                          break;
                        case "select":
                          (o =
                            "string" === typeof u.is
                              ? l.createElement("select", { is: u.is })
                              : l.createElement("select")),
                            u.multiple
                              ? (o.multiple = !0)
                              : u.size && (o.size = u.size);
                          break;
                        default:
                          o =
                            "string" === typeof u.is
                              ? l.createElement(r, { is: u.is })
                              : l.createElement(r);
                      }
                  }
                  (o[Ue] = t), (o[He] = u);
                  e: for (l = t.child; null !== l; ) {
                    if (5 === l.tag || 6 === l.tag) o.appendChild(l.stateNode);
                    else if (4 !== l.tag && 27 !== l.tag && null !== l.child) {
                      (l.child.return = l), (l = l.child);
                      continue;
                    }
                    if (l === t) break e;
                    for (; null === l.sibling; ) {
                      if (null === l.return || l.return === t) break e;
                      l = l.return;
                    }
                    (l.sibling.return = l.return), (l = l.sibling);
                  }
                  t.stateNode = o;
                  e: switch ((fd(o, r, u), r)) {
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
                  u && la(t);
                }
              }
              return (
                fa(t),
                aa(t, t.type, null === e || e.memoizedProps, t.pendingProps, n),
                null
              );
            case 6:
              if (e && null != t.stateNode) e.memoizedProps !== u && la(t);
              else {
                if ("string" !== typeof u && null === t.stateNode)
                  throw Error(i(166));
                if (((e = $.current), yr(t))) {
                  if (
                    ((e = t.stateNode),
                    (n = t.memoizedProps),
                    (u = null),
                    null !== (r = sr))
                  )
                    switch (r.tag) {
                      case 27:
                      case 5:
                        u = r.memoizedProps;
                    }
                  (e[Ue] = t),
                    (e = !!(
                      e.nodeValue === n ||
                      (null !== u && !0 === u.suppressHydrationWarning) ||
                      sd(e.nodeValue, n)
                    )) || Dr(t, !0);
                } else
                  ((e = md(e).createTextNode(u))[Ue] = t), (t.stateNode = e);
              }
              return fa(t), null;
            case 31:
              if (
                ((n = t.memoizedState), null === e || null !== e.memoizedState)
              ) {
                if (((u = yr(t)), null !== n)) {
                  if (null === e) {
                    if (!u) throw Error(i(318));
                    if (
                      !(e =
                        null !== (e = t.memoizedState) ? e.dehydrated : null)
                    )
                      throw Error(i(557));
                    e[Ue] = t;
                  } else
                    vr(),
                      0 === (128 & t.flags) && (t.memoizedState = null),
                      (t.flags |= 4);
                  fa(t), (e = !1);
                } else
                  (n = Fr()),
                    null !== e &&
                      null !== e.memoizedState &&
                      (e.memoizedState.hydrationErrors = n),
                    (e = !0);
                if (!e) return 256 & t.flags ? (Mo(t), t) : (Mo(t), null);
                if (0 !== (128 & t.flags)) throw Error(i(558));
              }
              return fa(t), null;
            case 13:
              if (
                ((u = t.memoizedState),
                null === e ||
                  (null !== e.memoizedState &&
                    null !== e.memoizedState.dehydrated))
              ) {
                if (((r = yr(t)), null !== u && null !== u.dehydrated)) {
                  if (null === e) {
                    if (!r) throw Error(i(318));
                    if (
                      !(r =
                        null !== (r = t.memoizedState) ? r.dehydrated : null)
                    )
                      throw Error(i(317));
                    r[Ue] = t;
                  } else
                    vr(),
                      0 === (128 & t.flags) && (t.memoizedState = null),
                      (t.flags |= 4);
                  fa(t), (r = !1);
                } else
                  (r = Fr()),
                    null !== e &&
                      null !== e.memoizedState &&
                      (e.memoizedState.hydrationErrors = r),
                    (r = !0);
                if (!r) return 256 & t.flags ? (Mo(t), t) : (Mo(t), null);
              }
              return (
                Mo(t),
                0 !== (128 & t.flags)
                  ? ((t.lanes = n), t)
                  : ((n = null !== u),
                    (e = null !== e && null !== e.memoizedState),
                    n &&
                      ((r = null),
                      null !== (u = t.child).alternate &&
                        null !== u.alternate.memoizedState &&
                        null !== u.alternate.memoizedState.cachePool &&
                        (r = u.alternate.memoizedState.cachePool.pool),
                      (o = null),
                      null !== u.memoizedState &&
                        null !== u.memoizedState.cachePool &&
                        (o = u.memoizedState.cachePool.pool),
                      o !== r && (u.flags |= 2048)),
                    n !== e && n && (t.child.flags |= 8192),
                    ca(t, t.updateQueue),
                    fa(t),
                    null)
              );
            case 4:
              return (
                X(), null === e && Zc(t.stateNode.containerInfo), fa(t), null
              );
            case 10:
              return kr(t.type), fa(t), null;
            case 19:
              if ((j(jo), null === (u = t.memoizedState))) return fa(t), null;
              if (((r = 0 !== (128 & t.flags)), null === (o = u.rendering)))
                if (r) da(u, !1);
                else {
                  if (0 !== bs || (null !== e && 0 !== (128 & e.flags)))
                    for (e = t.child; null !== e; ) {
                      if (null !== (o = Uo(e))) {
                        for (
                          t.flags |= 128,
                            da(u, !1),
                            e = o.updateQueue,
                            t.updateQueue = e,
                            ca(t, e),
                            t.subtreeFlags = 0,
                            e = n,
                            n = t.child;
                          null !== n;

                        )
                          Uu(n, e), (n = n.sibling);
                        return (
                          U(jo, (1 & jo.current) | 2),
                          dr && rr(t, u.treeForkCount),
                          t.child
                        );
                      }
                      e = e.sibling;
                    }
                  null !== u.tail &&
                    ae() > Is &&
                    ((t.flags |= 128),
                    (r = !0),
                    da(u, !1),
                    (t.lanes = 4194304));
                }
              else {
                if (!r)
                  if (null !== (e = Uo(o))) {
                    if (
                      ((t.flags |= 128),
                      (r = !0),
                      (e = e.updateQueue),
                      (t.updateQueue = e),
                      ca(t, e),
                      da(u, !0),
                      null === u.tail &&
                        "hidden" === u.tailMode &&
                        !o.alternate &&
                        !dr)
                    )
                      return fa(t), null;
                  } else
                    2 * ae() - u.renderingStartTime > Is &&
                      536870912 !== n &&
                      ((t.flags |= 128),
                      (r = !0),
                      da(u, !1),
                      (t.lanes = 4194304));
                u.isBackwards
                  ? ((o.sibling = t.child), (t.child = o))
                  : (null !== (e = u.last) ? (e.sibling = o) : (t.child = o),
                    (u.last = o));
              }
              return null !== u.tail
                ? ((e = u.tail),
                  (u.rendering = e),
                  (u.tail = e.sibling),
                  (u.renderingStartTime = ae()),
                  (e.sibling = null),
                  (n = jo.current),
                  U(jo, r ? (1 & n) | 2 : 1 & n),
                  dr && rr(t, u.treeForkCount),
                  e)
                : (fa(t), null);
            case 22:
            case 23:
              return (
                Mo(t),
                To(),
                (u = null !== t.memoizedState),
                null !== e
                  ? (null !== e.memoizedState) !== u && (t.flags |= 8192)
                  : u && (t.flags |= 8192),
                u
                  ? 0 !== (536870912 & n) &&
                    0 === (128 & t.flags) &&
                    (fa(t), 6 & t.subtreeFlags && (t.flags |= 8192))
                  : fa(t),
                null !== (n = t.updateQueue) && ca(t, n.retryQueue),
                (n = null),
                null !== e &&
                  null !== e.memoizedState &&
                  null !== e.memoizedState.cachePool &&
                  (n = e.memoizedState.cachePool.pool),
                (u = null),
                null !== t.memoizedState &&
                  null !== t.memoizedState.cachePool &&
                  (u = t.memoizedState.cachePool.pool),
                u !== n && (t.flags |= 2048),
                null !== e && j(Qr),
                null
              );
            case 24:
              return (
                (n = null),
                null !== e && (n = e.memoizedState.cache),
                t.memoizedState.cache !== n && (t.flags |= 2048),
                kr(zr),
                fa(t),
                null
              );
            case 25:
            case 30:
              return null;
          }
          throw Error(i(156, t.tag));
        }
        function ha(e, t) {
          switch ((lr(t), t.tag)) {
            case 1:
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 3:
              return (
                kr(zr),
                X(),
                0 !== (65536 & (e = t.flags)) && 0 === (128 & e)
                  ? ((t.flags = (-65537 & e) | 128), t)
                  : null
              );
            case 26:
            case 27:
            case 5:
              return J(t), null;
            case 31:
              if (null !== t.memoizedState) {
                if ((Mo(t), null === t.alternate)) throw Error(i(340));
                vr();
              }
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 13:
              if (
                (Mo(t), null !== (e = t.memoizedState) && null !== e.dehydrated)
              ) {
                if (null === t.alternate) throw Error(i(340));
                vr();
              }
              return 65536 & (e = t.flags)
                ? ((t.flags = (-65537 & e) | 128), t)
                : null;
            case 19:
              return j(jo), null;
            case 4:
              return X(), null;
            case 10:
              return kr(t.type), null;
            case 22:
            case 23:
              return (
                Mo(t),
                To(),
                null !== e && j(Qr),
                65536 & (e = t.flags)
                  ? ((t.flags = (-65537 & e) | 128), t)
                  : null
              );
            case 24:
              return kr(zr), null;
            default:
              return null;
          }
        }
        function Da(e, t) {
          switch ((lr(t), t.tag)) {
            case 3:
              kr(zr), X();
              break;
            case 26:
            case 27:
            case 5:
              J(t);
              break;
            case 4:
              X();
              break;
            case 31:
              null !== t.memoizedState && Mo(t);
              break;
            case 13:
              Mo(t);
              break;
            case 19:
              j(jo);
              break;
            case 10:
              kr(t.type);
              break;
            case 22:
            case 23:
              Mo(t), To(), null !== e && j(Qr);
              break;
            case 24:
              kr(zr);
          }
        }
        function ma(e, t) {
          try {
            var n = t.updateQueue,
              u = null !== n ? n.lastEffect : null;
            if (null !== u) {
              var r = u.next;
              n = r;
              do {
                if ((n.tag & e) === e) {
                  u = void 0;
                  var o = n.create,
                    i = n.inst;
                  (u = o()), (i.destroy = u);
                }
                n = n.next;
              } while (n !== r);
            }
          } catch (l) {
            bc(t, t.return, l);
          }
        }
        function ga(e, t, n) {
          try {
            var u = t.updateQueue,
              r = null !== u ? u.lastEffect : null;
            if (null !== r) {
              var o = r.next;
              u = o;
              do {
                if ((u.tag & e) === e) {
                  var i = u.inst,
                    l = i.destroy;
                  if (void 0 !== l) {
                    (i.destroy = void 0), (r = t);
                    var a = n,
                      s = l;
                    try {
                      s();
                    } catch (c) {
                      bc(r, a, c);
                    }
                  }
                }
                u = u.next;
              } while (u !== o);
            }
          } catch (c) {
            bc(t, t.return, c);
          }
        }
        function ya(e) {
          var t = e.updateQueue;
          if (null !== t) {
            var n = e.stateNode;
            try {
              xo(t, n);
            } catch (u) {
              bc(e, e.return, u);
            }
          }
        }
        function va(e, t, n) {
          (n.props = bl(e.type, e.memoizedProps)), (n.state = e.memoizedState);
          try {
            n.componentWillUnmount();
          } catch (u) {
            bc(e, t, u);
          }
        }
        function Fa(e, t) {
          try {
            var n = e.ref;
            if (null !== n) {
              switch (e.tag) {
                case 26:
                case 27:
                case 5:
                  var u = e.stateNode;
                  break;
                default:
                  u = e.stateNode;
              }
              "function" === typeof n ? (e.refCleanup = n(u)) : (n.current = u);
            }
          } catch (r) {
            bc(e, t, r);
          }
        }
        function Ca(e, t) {
          var n = e.ref,
            u = e.refCleanup;
          if (null !== n)
            if ("function" === typeof u)
              try {
                u();
              } catch (r) {
                bc(e, t, r);
              } finally {
                (e.refCleanup = null),
                  null != (e = e.alternate) && (e.refCleanup = null);
              }
            else if ("function" === typeof n)
              try {
                n(null);
              } catch (o) {
                bc(e, t, o);
              }
            else n.current = null;
        }
        function Ea(e) {
          var t = e.type,
            n = e.memoizedProps,
            u = e.stateNode;
          try {
            e: switch (t) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n.autoFocus && u.focus();
                break e;
              case "img":
                n.src ? (u.src = n.src) : n.srcSet && (u.srcset = n.srcSet);
            }
          } catch (r) {
            bc(e, e.return, r);
          }
        }
        function ba(e, t, n) {
          try {
            var u = e.stateNode;
            !(function (e, t, n, u) {
              switch (t) {
                case "div":
                case "span":
                case "svg":
                case "path":
                case "a":
                case "g":
                case "p":
                case "li":
                  break;
                case "input":
                  var r = null,
                    o = null,
                    l = null,
                    a = null,
                    s = null,
                    c = null,
                    d = null;
                  for (h in n) {
                    var f = n[h];
                    if (n.hasOwnProperty(h) && null != f)
                      switch (h) {
                        case "checked":
                        case "value":
                          break;
                        case "defaultValue":
                          s = f;
                        default:
                          u.hasOwnProperty(h) || cd(e, t, h, null, u, f);
                      }
                  }
                  for (var p in u) {
                    var h = u[p];
                    if (
                      ((f = n[p]),
                      u.hasOwnProperty(p) && (null != h || null != f))
                    )
                      switch (p) {
                        case "type":
                          o = h;
                          break;
                        case "name":
                          r = h;
                          break;
                        case "checked":
                          c = h;
                          break;
                        case "defaultChecked":
                          d = h;
                          break;
                        case "value":
                          l = h;
                          break;
                        case "defaultValue":
                          a = h;
                          break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                          if (null != h) throw Error(i(137, t));
                          break;
                        default:
                          h !== f && cd(e, t, p, h, u, f);
                      }
                  }
                  return void yt(e, l, a, s, c, d, o, r);
                case "select":
                  for (o in ((h = l = a = p = null), n))
                    if (((s = n[o]), n.hasOwnProperty(o) && null != s))
                      switch (o) {
                        case "value":
                          break;
                        case "multiple":
                          h = s;
                        default:
                          u.hasOwnProperty(o) || cd(e, t, o, null, u, s);
                      }
                  for (r in u)
                    if (
                      ((o = u[r]),
                      (s = n[r]),
                      u.hasOwnProperty(r) && (null != o || null != s))
                    )
                      switch (r) {
                        case "value":
                          p = o;
                          break;
                        case "defaultValue":
                          a = o;
                          break;
                        case "multiple":
                          l = o;
                        default:
                          o !== s && cd(e, t, r, o, u, s);
                      }
                  return (
                    (t = a),
                    (n = l),
                    (u = h),
                    void (null != p
                      ? Ct(e, !!n, p, !1)
                      : !!u !== !!n &&
                        (null != t
                          ? Ct(e, !!n, t, !0)
                          : Ct(e, !!n, n ? [] : "", !1)))
                  );
                case "textarea":
                  for (a in ((h = p = null), n))
                    if (
                      ((r = n[a]),
                      n.hasOwnProperty(a) && null != r && !u.hasOwnProperty(a))
                    )
                      switch (a) {
                        case "value":
                        case "children":
                          break;
                        default:
                          cd(e, t, a, null, u, r);
                      }
                  for (l in u)
                    if (
                      ((r = u[l]),
                      (o = n[l]),
                      u.hasOwnProperty(l) && (null != r || null != o))
                    )
                      switch (l) {
                        case "value":
                          p = r;
                          break;
                        case "defaultValue":
                          h = r;
                          break;
                        case "children":
                          break;
                        case "dangerouslySetInnerHTML":
                          if (null != r) throw Error(i(91));
                          break;
                        default:
                          r !== o && cd(e, t, l, r, u, o);
                      }
                  return void Et(e, p, h);
                case "option":
                  for (var D in n)
                    if (
                      ((p = n[D]),
                      n.hasOwnProperty(D) && null != p && !u.hasOwnProperty(D))
                    )
                      if ("selected" === D) e.selected = !1;
                      else cd(e, t, D, null, u, p);
                  for (s in u)
                    if (
                      ((p = u[s]),
                      (h = n[s]),
                      u.hasOwnProperty(s) &&
                        p !== h &&
                        (null != p || null != h))
                    )
                      if ("selected" === s)
                        e.selected =
                          p && "function" !== typeof p && "symbol" !== typeof p;
                      else cd(e, t, s, p, u, h);
                  return;
                case "img":
                case "link":
                case "area":
                case "base":
                case "br":
                case "col":
                case "embed":
                case "hr":
                case "keygen":
                case "meta":
                case "param":
                case "source":
                case "track":
                case "wbr":
                case "menuitem":
                  for (var m in n)
                    (p = n[m]),
                      n.hasOwnProperty(m) &&
                        null != p &&
                        !u.hasOwnProperty(m) &&
                        cd(e, t, m, null, u, p);
                  for (c in u)
                    if (
                      ((p = u[c]),
                      (h = n[c]),
                      u.hasOwnProperty(c) &&
                        p !== h &&
                        (null != p || null != h))
                    )
                      switch (c) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                          if (null != p) throw Error(i(137, t));
                          break;
                        default:
                          cd(e, t, c, p, u, h);
                      }
                  return;
                default:
                  if (St(t)) {
                    for (var g in n)
                      (p = n[g]),
                        n.hasOwnProperty(g) &&
                          void 0 !== p &&
                          !u.hasOwnProperty(g) &&
                          dd(e, t, g, void 0, u, p);
                    for (d in u)
                      (p = u[d]),
                        (h = n[d]),
                        !u.hasOwnProperty(d) ||
                          p === h ||
                          (void 0 === p && void 0 === h) ||
                          dd(e, t, d, p, u, h);
                    return;
                  }
              }
              for (var y in n)
                (p = n[y]),
                  n.hasOwnProperty(y) &&
                    null != p &&
                    !u.hasOwnProperty(y) &&
                    cd(e, t, y, null, u, p);
              for (f in u)
                (p = u[f]),
                  (h = n[f]),
                  !u.hasOwnProperty(f) ||
                    p === h ||
                    (null == p && null == h) ||
                    cd(e, t, f, p, u, h);
            })(u, e.type, n, t),
              (u[He] = t);
          } catch (r) {
            bc(e, e.return, r);
          }
        }
        function Aa(e) {
          return (
            5 === e.tag ||
            3 === e.tag ||
            26 === e.tag ||
            (27 === e.tag && kd(e.type)) ||
            4 === e.tag
          );
        }
        function wa(e) {
          e: for (;;) {
            for (; null === e.sibling; ) {
              if (null === e.return || Aa(e.return)) return null;
              e = e.return;
            }
            for (
              e.sibling.return = e.return, e = e.sibling;
              5 !== e.tag && 6 !== e.tag && 18 !== e.tag;

            ) {
              if (27 === e.tag && kd(e.type)) continue e;
              if (2 & e.flags) continue e;
              if (null === e.child || 4 === e.tag) continue e;
              (e.child.return = e), (e = e.child);
            }
            if (!(2 & e.flags)) return e.stateNode;
          }
        }
        function ka(e, t, n) {
          var u = e.tag;
          if (5 === u || 6 === u)
            (e = e.stateNode),
              t
                ? (9 === n.nodeType
                    ? n.body
                    : "HTML" === n.nodeName
                    ? n.ownerDocument.body
                    : n
                  ).insertBefore(e, t)
                : ((t =
                    9 === n.nodeType
                      ? n.body
                      : "HTML" === n.nodeName
                      ? n.ownerDocument.body
                      : n).appendChild(e),
                  (null !== (n = n._reactRootContainer) && void 0 !== n) ||
                    null !== t.onclick ||
                    (t.onclick = Tt));
          else if (
            4 !== u &&
            (27 === u && kd(e.type) && ((n = e.stateNode), (t = null)),
            null !== (e = e.child))
          )
            for (ka(e, t, n), e = e.sibling; null !== e; )
              ka(e, t, n), (e = e.sibling);
        }
        function xa(e, t, n) {
          var u = e.tag;
          if (5 === u || 6 === u)
            (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
          else if (
            4 !== u &&
            (27 === u && kd(e.type) && (n = e.stateNode),
            null !== (e = e.child))
          )
            for (xa(e, t, n), e = e.sibling; null !== e; )
              xa(e, t, n), (e = e.sibling);
        }
        function Sa(e) {
          var t = e.stateNode,
            n = e.memoizedProps;
          try {
            for (var u = e.type, r = t.attributes; r.length; )
              t.removeAttributeNode(r[0]);
            fd(t, u, n), (t[Ue] = e), (t[He] = n);
          } catch (o) {
            bc(e, e.return, o);
          }
        }
        var Ba = !1,
          _a = !1,
          Pa = !1,
          Ta = "function" === typeof WeakSet ? WeakSet : Set,
          Oa = null;
        function Ia(e, t, n) {
          var u = n.flags;
          switch (n.tag) {
            case 0:
            case 11:
            case 15:
              Ka(e, n), 4 & u && ma(5, n);
              break;
            case 1:
              if ((Ka(e, n), 4 & u))
                if (((e = n.stateNode), null === t))
                  try {
                    e.componentDidMount();
                  } catch (i) {
                    bc(n, n.return, i);
                  }
                else {
                  var r = bl(n.type, t.memoizedProps);
                  t = t.memoizedState;
                  try {
                    e.componentDidUpdate(
                      r,
                      t,
                      e.__reactInternalSnapshotBeforeUpdate
                    );
                  } catch (l) {
                    bc(n, n.return, l);
                  }
                }
              64 & u && ya(n), 512 & u && Fa(n, n.return);
              break;
            case 3:
              if ((Ka(e, n), 64 & u && null !== (e = n.updateQueue))) {
                if (((t = null), null !== n.child))
                  switch (n.child.tag) {
                    case 27:
                    case 5:
                    case 1:
                      t = n.child.stateNode;
                  }
                try {
                  xo(e, t);
                } catch (i) {
                  bc(n, n.return, i);
                }
              }
              break;
            case 27:
              null === t && 4 & u && Sa(n);
            case 26:
            case 5:
              Ka(e, n),
                null === t && 4 & u && Ea(n),
                512 & u && Fa(n, n.return);
              break;
            case 12:
              Ka(e, n);
              break;
            case 31:
              Ka(e, n), 4 & u && ja(e, n);
              break;
            case 13:
              Ka(e, n),
                4 & u && Ua(e, n),
                64 & u &&
                  null !== (e = n.memoizedState) &&
                  null !== (e = e.dehydrated) &&
                  (function (e, t) {
                    var n = e.ownerDocument;
                    if ("$~" === e.data) e._reactRetry = t;
                    else if ("$?" !== e.data || "loading" !== n.readyState) t();
                    else {
                      var u = function () {
                        t(), n.removeEventListener("DOMContentLoaded", u);
                      };
                      n.addEventListener("DOMContentLoaded", u),
                        (e._reactRetry = u);
                    }
                  })(e, (n = xc.bind(null, n)));
              break;
            case 22:
              if (!(u = null !== n.memoizedState || Ba)) {
                (t = (null !== t && null !== t.memoizedState) || _a), (r = Ba);
                var o = _a;
                (Ba = u),
                  (_a = t) && !o
                    ? Ya(e, n, 0 !== (8772 & n.subtreeFlags))
                    : Ka(e, n),
                  (Ba = r),
                  (_a = o);
              }
              break;
            case 30:
              break;
            default:
              Ka(e, n);
          }
        }
        function Na(e) {
          var t = e.alternate;
          null !== t && ((e.alternate = null), Na(t)),
            (e.child = null),
            (e.deletions = null),
            (e.sibling = null),
            5 === e.tag && null !== (t = e.stateNode) && Xe(t),
            (e.stateNode = null),
            (e.return = null),
            (e.dependencies = null),
            (e.memoizedProps = null),
            (e.memoizedState = null),
            (e.pendingProps = null),
            (e.stateNode = null),
            (e.updateQueue = null);
        }
        var La = null,
          Ra = !1;
        function za(e, t, n) {
          for (n = n.child; null !== n; ) Ma(e, t, n), (n = n.sibling);
        }
        function Ma(e, t, n) {
          if (ye && "function" === typeof ye.onCommitFiberUnmount)
            try {
              ye.onCommitFiberUnmount(ge, n);
            } catch (o) {}
          switch (n.tag) {
            case 26:
              _a || Ca(n, t),
                za(e, t, n),
                n.memoizedState
                  ? n.memoizedState.count--
                  : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
              break;
            case 27:
              _a || Ca(n, t);
              var u = La,
                r = Ra;
              kd(n.type) && ((La = n.stateNode), (Ra = !1)),
                za(e, t, n),
                zd(n.stateNode),
                (La = u),
                (Ra = r);
              break;
            case 5:
              _a || Ca(n, t);
            case 6:
              if (
                ((u = La),
                (r = Ra),
                (La = null),
                za(e, t, n),
                (Ra = r),
                null !== (La = u))
              )
                if (Ra)
                  try {
                    (9 === La.nodeType
                      ? La.body
                      : "HTML" === La.nodeName
                      ? La.ownerDocument.body
                      : La
                    ).removeChild(n.stateNode);
                  } catch (i) {
                    bc(n, t, i);
                  }
                else
                  try {
                    La.removeChild(n.stateNode);
                  } catch (i) {
                    bc(n, t, i);
                  }
              break;
            case 18:
              null !== La &&
                (Ra
                  ? (xd(
                      9 === (e = La).nodeType
                        ? e.body
                        : "HTML" === e.nodeName
                        ? e.ownerDocument.body
                        : e,
                      n.stateNode
                    ),
                    Wf(e))
                  : xd(La, n.stateNode));
              break;
            case 4:
              (u = La),
                (r = Ra),
                (La = n.stateNode.containerInfo),
                (Ra = !0),
                za(e, t, n),
                (La = u),
                (Ra = r);
              break;
            case 0:
            case 11:
            case 14:
            case 15:
              ga(2, n, t), _a || ga(4, n, t), za(e, t, n);
              break;
            case 1:
              _a ||
                (Ca(n, t),
                "function" === typeof (u = n.stateNode).componentWillUnmount &&
                  va(n, t, u)),
                za(e, t, n);
              break;
            case 21:
              za(e, t, n);
              break;
            case 22:
              (_a = (u = _a) || null !== n.memoizedState),
                za(e, t, n),
                (_a = u);
              break;
            default:
              za(e, t, n);
          }
        }
        function ja(e, t) {
          if (
            null === t.memoizedState &&
            null !== (e = t.alternate) &&
            null !== (e = e.memoizedState)
          ) {
            e = e.dehydrated;
            try {
              Wf(e);
            } catch (n) {
              bc(t, t.return, n);
            }
          }
        }
        function Ua(e, t) {
          if (
            null === t.memoizedState &&
            null !== (e = t.alternate) &&
            null !== (e = e.memoizedState) &&
            null !== (e = e.dehydrated)
          )
            try {
              Wf(e);
            } catch (n) {
              bc(t, t.return, n);
            }
        }
        function Ha(e, t) {
          var n = (function (e) {
            switch (e.tag) {
              case 31:
              case 13:
              case 19:
                var t = e.stateNode;
                return null === t && (t = e.stateNode = new Ta()), t;
              case 22:
                return (
                  null === (t = (e = e.stateNode)._retryCache) &&
                    (t = e._retryCache = new Ta()),
                  t
                );
              default:
                throw Error(i(435, e.tag));
            }
          })(e);
          t.forEach(function (t) {
            if (!n.has(t)) {
              n.add(t);
              var u = Sc.bind(null, e, t);
              t.then(u, u);
            }
          });
        }
        function qa(e, t) {
          var n = t.deletions;
          if (null !== n)
            for (var u = 0; u < n.length; u++) {
              var r = n[u],
                o = e,
                l = t,
                a = l;
              e: for (; null !== a; ) {
                switch (a.tag) {
                  case 27:
                    if (kd(a.type)) {
                      (La = a.stateNode), (Ra = !1);
                      break e;
                    }
                    break;
                  case 5:
                    (La = a.stateNode), (Ra = !1);
                    break e;
                  case 3:
                  case 4:
                    (La = a.stateNode.containerInfo), (Ra = !0);
                    break e;
                }
                a = a.return;
              }
              if (null === La) throw Error(i(160));
              Ma(o, l, r),
                (La = null),
                (Ra = !1),
                null !== (o = r.alternate) && (o.return = null),
                (r.return = null);
            }
          if (13886 & t.subtreeFlags)
            for (t = t.child; null !== t; ) Wa(t, e), (t = t.sibling);
        }
        var Va = null;
        function Wa(e, t) {
          var n = e.alternate,
            u = e.flags;
          switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
              qa(t, e),
                $a(e),
                4 & u && (ga(3, e, e.return), ma(3, e), ga(5, e, e.return));
              break;
            case 1:
              qa(t, e),
                $a(e),
                512 & u && (_a || null === n || Ca(n, n.return)),
                64 & u &&
                  Ba &&
                  null !== (e = e.updateQueue) &&
                  null !== (u = e.callbacks) &&
                  ((n = e.shared.hiddenCallbacks),
                  (e.shared.hiddenCallbacks = null === n ? u : n.concat(u)));
              break;
            case 26:
              var r = Va;
              if (
                (qa(t, e),
                $a(e),
                512 & u && (_a || null === n || Ca(n, n.return)),
                4 & u)
              ) {
                var o = null !== n ? n.memoizedState : null;
                if (((u = e.memoizedState), null === n))
                  if (null === u)
                    if (null === e.stateNode) {
                      e: {
                        (u = e.type),
                          (n = e.memoizedProps),
                          (r = r.ownerDocument || r);
                        t: switch (u) {
                          case "title":
                            (!(o = r.getElementsByTagName("title")[0]) ||
                              o[Ke] ||
                              o[Ue] ||
                              "http://www.w3.org/2000/svg" === o.namespaceURI ||
                              o.hasAttribute("itemprop")) &&
                              ((o = r.createElement(u)),
                              r.head.insertBefore(
                                o,
                                r.querySelector("head > title")
                              )),
                              fd(o, u, n),
                              (o[Ue] = e),
                              et(o),
                              (u = o);
                            break e;
                          case "link":
                            var l = nf("link", "href", r).get(
                              u + (n.href || "")
                            );
                            if (l)
                              for (var a = 0; a < l.length; a++)
                                if (
                                  (o = l[a]).getAttribute("href") ===
                                    (null == n.href || "" === n.href
                                      ? null
                                      : n.href) &&
                                  o.getAttribute("rel") ===
                                    (null == n.rel ? null : n.rel) &&
                                  o.getAttribute("title") ===
                                    (null == n.title ? null : n.title) &&
                                  o.getAttribute("crossorigin") ===
                                    (null == n.crossOrigin
                                      ? null
                                      : n.crossOrigin)
                                ) {
                                  l.splice(a, 1);
                                  break t;
                                }
                            fd((o = r.createElement(u)), u, n),
                              r.head.appendChild(o);
                            break;
                          case "meta":
                            if (
                              (l = nf("meta", "content", r).get(
                                u + (n.content || "")
                              ))
                            )
                              for (a = 0; a < l.length; a++)
                                if (
                                  (o = l[a]).getAttribute("content") ===
                                    (null == n.content
                                      ? null
                                      : "" + n.content) &&
                                  o.getAttribute("name") ===
                                    (null == n.name ? null : n.name) &&
                                  o.getAttribute("property") ===
                                    (null == n.property ? null : n.property) &&
                                  o.getAttribute("http-equiv") ===
                                    (null == n.httpEquiv
                                      ? null
                                      : n.httpEquiv) &&
                                  o.getAttribute("charset") ===
                                    (null == n.charSet ? null : n.charSet)
                                ) {
                                  l.splice(a, 1);
                                  break t;
                                }
                            fd((o = r.createElement(u)), u, n),
                              r.head.appendChild(o);
                            break;
                          default:
                            throw Error(i(468, u));
                        }
                        (o[Ue] = e), et(o), (u = o);
                      }
                      e.stateNode = u;
                    } else uf(r, e.type, e.stateNode);
                  else e.stateNode = Jd(r, u, e.memoizedProps);
                else
                  o !== u
                    ? (null === o
                        ? null !== n.stateNode &&
                          (n = n.stateNode).parentNode.removeChild(n)
                        : o.count--,
                      null === u
                        ? uf(r, e.type, e.stateNode)
                        : Jd(r, u, e.memoizedProps))
                    : null === u &&
                      null !== e.stateNode &&
                      ba(e, e.memoizedProps, n.memoizedProps);
              }
              break;
            case 27:
              qa(t, e),
                $a(e),
                512 & u && (_a || null === n || Ca(n, n.return)),
                null !== n && 4 & u && ba(e, e.memoizedProps, n.memoizedProps);
              break;
            case 5:
              if (
                (qa(t, e),
                $a(e),
                512 & u && (_a || null === n || Ca(n, n.return)),
                32 & e.flags)
              ) {
                r = e.stateNode;
                try {
                  At(r, "");
                } catch (D) {
                  bc(e, e.return, D);
                }
              }
              4 & u &&
                null != e.stateNode &&
                ba(e, (r = e.memoizedProps), null !== n ? n.memoizedProps : r),
                1024 & u && (Pa = !0);
              break;
            case 6:
              if ((qa(t, e), $a(e), 4 & u)) {
                if (null === e.stateNode) throw Error(i(162));
                (u = e.memoizedProps), (n = e.stateNode);
                try {
                  n.nodeValue = u;
                } catch (D) {
                  bc(e, e.return, D);
                }
              }
              break;
            case 3:
              if (
                ((tf = null),
                (r = Va),
                (Va = Ud(t.containerInfo)),
                qa(t, e),
                (Va = r),
                $a(e),
                4 & u && null !== n && n.memoizedState.isDehydrated)
              )
                try {
                  Wf(t.containerInfo);
                } catch (D) {
                  bc(e, e.return, D);
                }
              Pa && ((Pa = !1), Qa(e));
              break;
            case 4:
              (u = Va),
                (Va = Ud(e.stateNode.containerInfo)),
                qa(t, e),
                $a(e),
                (Va = u);
              break;
            case 12:
            default:
              qa(t, e), $a(e);
              break;
            case 31:
            case 19:
              qa(t, e),
                $a(e),
                4 & u &&
                  null !== (u = e.updateQueue) &&
                  ((e.updateQueue = null), Ha(e, u));
              break;
            case 13:
              qa(t, e),
                $a(e),
                8192 & e.child.flags &&
                  (null !== e.memoizedState) !==
                    (null !== n && null !== n.memoizedState) &&
                  (Ts = ae()),
                4 & u &&
                  null !== (u = e.updateQueue) &&
                  ((e.updateQueue = null), Ha(e, u));
              break;
            case 22:
              r = null !== e.memoizedState;
              var s = null !== n && null !== n.memoizedState,
                c = Ba,
                d = _a;
              if (
                ((Ba = c || r),
                (_a = d || s),
                qa(t, e),
                (_a = d),
                (Ba = c),
                $a(e),
                8192 & u)
              )
                e: for (
                  t = e.stateNode,
                    t._visibility = r ? -2 & t._visibility : 1 | t._visibility,
                    r && (null === n || s || Ba || _a || Xa(e)),
                    n = null,
                    t = e;
                  ;

                ) {
                  if (5 === t.tag || 26 === t.tag) {
                    if (null === n) {
                      s = n = t;
                      try {
                        if (((o = s.stateNode), r))
                          "function" === typeof (l = o.style).setProperty
                            ? l.setProperty("display", "none", "important")
                            : (l.display = "none");
                        else {
                          a = s.stateNode;
                          var f = s.memoizedProps.style,
                            p =
                              void 0 !== f &&
                              null !== f &&
                              f.hasOwnProperty("display")
                                ? f.display
                                : null;
                          a.style.display =
                            null == p || "boolean" === typeof p
                              ? ""
                              : ("" + p).trim();
                        }
                      } catch (D) {
                        bc(s, s.return, D);
                      }
                    }
                  } else if (6 === t.tag) {
                    if (null === n) {
                      s = t;
                      try {
                        s.stateNode.nodeValue = r ? "" : s.memoizedProps;
                      } catch (D) {
                        bc(s, s.return, D);
                      }
                    }
                  } else if (18 === t.tag) {
                    if (null === n) {
                      s = t;
                      try {
                        var h = s.stateNode;
                        r ? Sd(h, !0) : Sd(s.stateNode, !1);
                      } catch (D) {
                        bc(s, s.return, D);
                      }
                    }
                  } else if (
                    ((22 !== t.tag && 23 !== t.tag) ||
                      null === t.memoizedState ||
                      t === e) &&
                    null !== t.child
                  ) {
                    (t.child.return = t), (t = t.child);
                    continue;
                  }
                  if (t === e) break e;
                  for (; null === t.sibling; ) {
                    if (null === t.return || t.return === e) break e;
                    n === t && (n = null), (t = t.return);
                  }
                  n === t && (n = null),
                    (t.sibling.return = t.return),
                    (t = t.sibling);
                }
              4 & u &&
                null !== (u = e.updateQueue) &&
                null !== (n = u.retryQueue) &&
                ((u.retryQueue = null), Ha(e, n));
            case 30:
            case 21:
          }
        }
        function $a(e) {
          var t = e.flags;
          if (2 & t) {
            try {
              for (var n, u = e.return; null !== u; ) {
                if (Aa(u)) {
                  n = u;
                  break;
                }
                u = u.return;
              }
              if (null == n) throw Error(i(160));
              switch (n.tag) {
                case 27:
                  var r = n.stateNode;
                  xa(e, wa(e), r);
                  break;
                case 5:
                  var o = n.stateNode;
                  32 & n.flags && (At(o, ""), (n.flags &= -33)),
                    xa(e, wa(e), o);
                  break;
                case 3:
                case 4:
                  var l = n.stateNode.containerInfo;
                  ka(e, wa(e), l);
                  break;
                default:
                  throw Error(i(161));
              }
            } catch (a) {
              bc(e, e.return, a);
            }
            e.flags &= -3;
          }
          4096 & t && (e.flags &= -4097);
        }
        function Qa(e) {
          if (1024 & e.subtreeFlags)
            for (e = e.child; null !== e; ) {
              var t = e;
              Qa(t),
                5 === t.tag && 1024 & t.flags && t.stateNode.reset(),
                (e = e.sibling);
            }
        }
        function Ka(e, t) {
          if (8772 & t.subtreeFlags)
            for (t = t.child; null !== t; )
              Ia(e, t.alternate, t), (t = t.sibling);
        }
        function Xa(e) {
          for (e = e.child; null !== e; ) {
            var t = e;
            switch (t.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                ga(4, t, t.return), Xa(t);
                break;
              case 1:
                Ca(t, t.return);
                var n = t.stateNode;
                "function" === typeof n.componentWillUnmount &&
                  va(t, t.return, n),
                  Xa(t);
                break;
              case 27:
                zd(t.stateNode);
              case 26:
              case 5:
                Ca(t, t.return), Xa(t);
                break;
              case 22:
                null === t.memoizedState && Xa(t);
                break;
              default:
                Xa(t);
            }
            e = e.sibling;
          }
        }
        function Ya(e, t, n) {
          for (
            n = n && 0 !== (8772 & t.subtreeFlags), t = t.child;
            null !== t;

          ) {
            var u = t.alternate,
              r = e,
              o = t,
              i = o.flags;
            switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Ya(r, o, n), ma(4, o);
                break;
              case 1:
                if (
                  (Ya(r, o, n),
                  "function" ===
                    typeof (r = (u = o).stateNode).componentDidMount)
                )
                  try {
                    r.componentDidMount();
                  } catch (s) {
                    bc(u, u.return, s);
                  }
                if (null !== (r = (u = o).updateQueue)) {
                  var l = u.stateNode;
                  try {
                    var a = r.shared.hiddenCallbacks;
                    if (null !== a)
                      for (
                        r.shared.hiddenCallbacks = null, r = 0;
                        r < a.length;
                        r++
                      )
                        ko(a[r], l);
                  } catch (s) {
                    bc(u, u.return, s);
                  }
                }
                n && 64 & i && ya(o), Fa(o, o.return);
                break;
              case 27:
                Sa(o);
              case 26:
              case 5:
                Ya(r, o, n), n && null === u && 4 & i && Ea(o), Fa(o, o.return);
                break;
              case 12:
                Ya(r, o, n);
                break;
              case 31:
                Ya(r, o, n), n && 4 & i && ja(r, o);
                break;
              case 13:
                Ya(r, o, n), n && 4 & i && Ua(r, o);
                break;
              case 22:
                null === o.memoizedState && Ya(r, o, n), Fa(o, o.return);
                break;
              case 30:
                break;
              default:
                Ya(r, o, n);
            }
            t = t.sibling;
          }
        }
        function Ja(e, t) {
          var n = null;
          null !== e &&
            null !== e.memoizedState &&
            null !== e.memoizedState.cachePool &&
            (n = e.memoizedState.cachePool.pool),
            (e = null),
            null !== t.memoizedState &&
              null !== t.memoizedState.cachePool &&
              (e = t.memoizedState.cachePool.pool),
            e !== n && (null != e && e.refCount++, null != n && jr(n));
        }
        function Ga(e, t) {
          (e = null),
            null !== t.alternate && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache) !== e &&
              (t.refCount++, null != e && jr(e));
        }
        function Za(e, t, n, u) {
          if (10256 & t.subtreeFlags)
            for (t = t.child; null !== t; ) es(e, t, n, u), (t = t.sibling);
        }
        function es(e, t, n, u) {
          var r = t.flags;
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Za(e, t, n, u), 2048 & r && ma(9, t);
              break;
            case 1:
            case 31:
            case 13:
            default:
              Za(e, t, n, u);
              break;
            case 3:
              Za(e, t, n, u),
                2048 & r &&
                  ((e = null),
                  null !== t.alternate && (e = t.alternate.memoizedState.cache),
                  (t = t.memoizedState.cache) !== e &&
                    (t.refCount++, null != e && jr(e)));
              break;
            case 12:
              if (2048 & r) {
                Za(e, t, n, u), (e = t.stateNode);
                try {
                  var o = t.memoizedProps,
                    i = o.id,
                    l = o.onPostCommit;
                  "function" === typeof l &&
                    l(
                      i,
                      null === t.alternate ? "mount" : "update",
                      e.passiveEffectDuration,
                      -0
                    );
                } catch (a) {
                  bc(t, t.return, a);
                }
              } else Za(e, t, n, u);
              break;
            case 23:
              break;
            case 22:
              (o = t.stateNode),
                (i = t.alternate),
                null !== t.memoizedState
                  ? 2 & o._visibility
                    ? Za(e, t, n, u)
                    : ns(e, t)
                  : 2 & o._visibility
                  ? Za(e, t, n, u)
                  : ((o._visibility |= 2),
                    ts(e, t, n, u, 0 !== (10256 & t.subtreeFlags) || !1)),
                2048 & r && Ja(i, t);
              break;
            case 24:
              Za(e, t, n, u), 2048 & r && Ga(t.alternate, t);
          }
        }
        function ts(e, t, n, u, r) {
          for (
            r = r && (0 !== (10256 & t.subtreeFlags) || !1), t = t.child;
            null !== t;

          ) {
            var o = e,
              i = t,
              l = n,
              a = u,
              s = i.flags;
            switch (i.tag) {
              case 0:
              case 11:
              case 15:
                ts(o, i, l, a, r), ma(8, i);
                break;
              case 23:
                break;
              case 22:
                var c = i.stateNode;
                null !== i.memoizedState
                  ? 2 & c._visibility
                    ? ts(o, i, l, a, r)
                    : ns(o, i)
                  : ((c._visibility |= 2), ts(o, i, l, a, r)),
                  r && 2048 & s && Ja(i.alternate, i);
                break;
              case 24:
                ts(o, i, l, a, r), r && 2048 & s && Ga(i.alternate, i);
                break;
              default:
                ts(o, i, l, a, r);
            }
            t = t.sibling;
          }
        }
        function ns(e, t) {
          if (10256 & t.subtreeFlags)
            for (t = t.child; null !== t; ) {
              var n = e,
                u = t,
                r = u.flags;
              switch (u.tag) {
                case 22:
                  ns(n, u), 2048 & r && Ja(u.alternate, u);
                  break;
                case 24:
                  ns(n, u), 2048 & r && Ga(u.alternate, u);
                  break;
                default:
                  ns(n, u);
              }
              t = t.sibling;
            }
        }
        var us = 8192;
        function rs(e, t, n) {
          if (e.subtreeFlags & us)
            for (e = e.child; null !== e; ) os(e, t, n), (e = e.sibling);
        }
        function os(e, t, n) {
          switch (e.tag) {
            case 26:
              rs(e, t, n),
                e.flags & us &&
                  null !== e.memoizedState &&
                  (function (e, t, n, u) {
                    if (
                      "stylesheet" === n.type &&
                      ("string" !== typeof u.media ||
                        !1 !== matchMedia(u.media).matches) &&
                      0 === (4 & n.state.loading)
                    ) {
                      if (null === n.instance) {
                        var r = $d(u.href),
                          o = t.querySelector(Qd(r));
                        if (o)
                          return (
                            null !== (t = o._p) &&
                              "object" === typeof t &&
                              "function" === typeof t.then &&
                              (e.count++, (e = lf.bind(e)), t.then(e, e)),
                            (n.state.loading |= 4),
                            (n.instance = o),
                            void et(o)
                          );
                        (o = t.ownerDocument || t),
                          (u = Kd(u)),
                          (r = Md.get(r)) && Zd(u, r),
                          et((o = o.createElement("link")));
                        var i = o;
                        (i._p = new Promise(function (e, t) {
                          (i.onload = e), (i.onerror = t);
                        })),
                          fd(o, "link", u),
                          (n.instance = o);
                      }
                      null === e.stylesheets && (e.stylesheets = new Map()),
                        e.stylesheets.set(n, t),
                        (t = n.state.preload) &&
                          0 === (3 & n.state.loading) &&
                          (e.count++,
                          (n = lf.bind(e)),
                          t.addEventListener("load", n),
                          t.addEventListener("error", n));
                    }
                  })(n, Va, e.memoizedState, e.memoizedProps);
              break;
            case 5:
            default:
              rs(e, t, n);
              break;
            case 3:
            case 4:
              var u = Va;
              (Va = Ud(e.stateNode.containerInfo)), rs(e, t, n), (Va = u);
              break;
            case 22:
              null === e.memoizedState &&
                (null !== (u = e.alternate) && null !== u.memoizedState
                  ? ((u = us), (us = 16777216), rs(e, t, n), (us = u))
                  : rs(e, t, n));
          }
        }
        function is(e) {
          var t = e.alternate;
          if (null !== t && null !== (e = t.child)) {
            t.child = null;
            do {
              (t = e.sibling), (e.sibling = null), (e = t);
            } while (null !== e);
          }
        }
        function ls(e) {
          var t = e.deletions;
          if (0 !== (16 & e.flags)) {
            if (null !== t)
              for (var n = 0; n < t.length; n++) {
                var u = t[n];
                (Oa = u), cs(u, e);
              }
            is(e);
          }
          if (10256 & e.subtreeFlags)
            for (e = e.child; null !== e; ) as(e), (e = e.sibling);
        }
        function as(e) {
          switch (e.tag) {
            case 0:
            case 11:
            case 15:
              ls(e), 2048 & e.flags && ga(9, e, e.return);
              break;
            case 3:
            case 12:
            default:
              ls(e);
              break;
            case 22:
              var t = e.stateNode;
              null !== e.memoizedState &&
              2 & t._visibility &&
              (null === e.return || 13 !== e.return.tag)
                ? ((t._visibility &= -3), ss(e))
                : ls(e);
          }
        }
        function ss(e) {
          var t = e.deletions;
          if (0 !== (16 & e.flags)) {
            if (null !== t)
              for (var n = 0; n < t.length; n++) {
                var u = t[n];
                (Oa = u), cs(u, e);
              }
            is(e);
          }
          for (e = e.child; null !== e; ) {
            switch ((t = e).tag) {
              case 0:
              case 11:
              case 15:
                ga(8, t, t.return), ss(t);
                break;
              case 22:
                2 & (n = t.stateNode)._visibility &&
                  ((n._visibility &= -3), ss(t));
                break;
              default:
                ss(t);
            }
            e = e.sibling;
          }
        }
        function cs(e, t) {
          for (; null !== Oa; ) {
            var n = Oa;
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                ga(8, n, t);
                break;
              case 23:
              case 22:
                if (
                  null !== n.memoizedState &&
                  null !== n.memoizedState.cachePool
                ) {
                  var u = n.memoizedState.cachePool.pool;
                  null != u && u.refCount++;
                }
                break;
              case 24:
                jr(n.memoizedState.cache);
            }
            if (null !== (u = n.child)) (u.return = n), (Oa = u);
            else
              e: for (n = e; null !== Oa; ) {
                var r = (u = Oa).sibling,
                  o = u.return;
                if ((Na(u), u === n)) {
                  Oa = null;
                  break e;
                }
                if (null !== r) {
                  (r.return = o), (Oa = r);
                  break e;
                }
                Oa = o;
              }
          }
        }
        var ds = {
            getCacheForType: function (e) {
              var t = Tr(zr),
                n = t.data.get(e);
              return void 0 === n && ((n = e()), t.data.set(e, n)), n;
            },
            cacheSignal: function () {
              return Tr(zr).controller.signal;
            },
          },
          fs = "function" === typeof WeakMap ? WeakMap : Map,
          ps = 0,
          hs = null,
          Ds = null,
          ms = 0,
          gs = 0,
          ys = null,
          vs = !1,
          Fs = !1,
          Cs = !1,
          Es = 0,
          bs = 0,
          As = 0,
          ws = 0,
          ks = 0,
          xs = 0,
          Ss = 0,
          Bs = null,
          _s = null,
          Ps = !1,
          Ts = 0,
          Os = 0,
          Is = 1 / 0,
          Ns = null,
          Ls = null,
          Rs = 0,
          zs = null,
          Ms = null,
          js = 0,
          Us = 0,
          Hs = null,
          qs = null,
          Vs = 0,
          Ws = null;
        function $s() {
          return 0 !== (2 & ps) && 0 !== ms
            ? ms & -ms
            : null !== I.T
            ? Hc()
            : ze();
        }
        function Qs() {
          if (0 === xs)
            if (0 === (536870912 & ms) || dr) {
              var e = Ae;
              0 === (3932160 & (Ae <<= 1)) && (Ae = 262144), (xs = e);
            } else xs = 536870912;
          return null !== (e = Oo.current) && (e.flags |= 32), xs;
        }
        function Ks(e, t, n) {
          ((e !== hs || (2 !== gs && 9 !== gs)) &&
            null === e.cancelPendingCommit) ||
            (tc(e, 0), Gs(e, ms, xs, !1)),
            Te(e, n),
            (0 !== (2 & ps) && e === hs) ||
              (e === hs &&
                (0 === (2 & ps) && (ws |= n), 4 === bs && Gs(e, ms, xs, !1)),
              Nc(e));
        }
        function Xs(e, t, n) {
          if (0 !== (6 & ps)) throw Error(i(327));
          for (
            var u =
                (!n && 0 === (127 & t) && 0 === (t & e.expiredLanes)) ||
                Se(e, t),
              r = u
                ? (function (e, t) {
                    var n = ps;
                    ps |= 2;
                    var u = rc(),
                      r = oc();
                    hs !== e || ms !== t
                      ? ((Ns = null), (Is = ae() + 500), tc(e, t))
                      : (Fs = Se(e, t));
                    e: for (;;)
                      try {
                        if (0 !== gs && null !== Ds) {
                          t = Ds;
                          var o = ys;
                          t: switch (gs) {
                            case 1:
                              (gs = 0), (ys = null), fc(e, t, o, 1);
                              break;
                            case 2:
                            case 9:
                              if (to(o)) {
                                (gs = 0), (ys = null), dc(t);
                                break;
                              }
                              (t = function () {
                                (2 !== gs && 9 !== gs) || hs !== e || (gs = 7),
                                  Nc(e);
                              }),
                                o.then(t, t);
                              break e;
                            case 3:
                              gs = 7;
                              break e;
                            case 4:
                              gs = 5;
                              break e;
                            case 7:
                              to(o)
                                ? ((gs = 0), (ys = null), dc(t))
                                : ((gs = 0), (ys = null), fc(e, t, o, 7));
                              break;
                            case 5:
                              var l = null;
                              switch (Ds.tag) {
                                case 26:
                                  l = Ds.memoizedState;
                                case 5:
                                case 27:
                                  var a = Ds;
                                  if (l ? rf(l) : a.stateNode.complete) {
                                    (gs = 0), (ys = null);
                                    var s = a.sibling;
                                    if (null !== s) Ds = s;
                                    else {
                                      var c = a.return;
                                      null !== c
                                        ? ((Ds = c), pc(c))
                                        : (Ds = null);
                                    }
                                    break t;
                                  }
                              }
                              (gs = 0), (ys = null), fc(e, t, o, 5);
                              break;
                            case 6:
                              (gs = 0), (ys = null), fc(e, t, o, 6);
                              break;
                            case 8:
                              ec(), (bs = 6);
                              break e;
                            default:
                              throw Error(i(462));
                          }
                        }
                        sc();
                        break;
                      } catch (d) {
                        nc(e, d);
                      }
                    return (
                      (Ar = br = null),
                      (I.H = u),
                      (I.A = r),
                      (ps = n),
                      null !== Ds ? 0 : ((hs = null), (ms = 0), _u(), bs)
                    );
                  })(e, t)
                : lc(e, t, !0),
              o = u;
            ;

          ) {
            if (0 === r) {
              Fs && !u && Gs(e, t, 0, !1);
              break;
            }
            if (((n = e.current.alternate), !o || Js(n))) {
              if (2 === r) {
                if (((o = t), e.errorRecoveryDisabledLanes & o)) var l = 0;
                else
                  l =
                    0 !== (l = -536870913 & e.pendingLanes)
                      ? l
                      : 536870912 & l
                      ? 536870912
                      : 0;
                if (0 !== l) {
                  t = l;
                  e: {
                    var a = e;
                    r = Bs;
                    var s = a.current.memoizedState.isDehydrated;
                    if (
                      (s && (tc(a, l).flags |= 256), 2 !== (l = lc(a, l, !1)))
                    ) {
                      if (Cs && !s) {
                        (a.errorRecoveryDisabledLanes |= o), (ws |= o), (r = 4);
                        break e;
                      }
                      (o = _s),
                        (_s = r),
                        null !== o &&
                          (null === _s ? (_s = o) : _s.push.apply(_s, o));
                    }
                    r = l;
                  }
                  if (((o = !1), 2 !== r)) continue;
                }
              }
              if (1 === r) {
                tc(e, 0), Gs(e, t, 0, !0);
                break;
              }
              e: {
                switch (((u = e), (o = r))) {
                  case 0:
                  case 1:
                    throw Error(i(345));
                  case 4:
                    if ((4194048 & t) !== t) break;
                  case 6:
                    Gs(u, t, xs, !vs);
                    break e;
                  case 2:
                    _s = null;
                    break;
                  case 3:
                  case 5:
                    break;
                  default:
                    throw Error(i(329));
                }
                if ((62914560 & t) === t && 10 < (r = Ts + 300 - ae())) {
                  if ((Gs(u, t, xs, !vs), 0 !== xe(u, 0, !0))) break e;
                  (js = t),
                    (u.timeoutHandle = Cd(
                      Ys.bind(
                        null,
                        u,
                        n,
                        _s,
                        Ns,
                        Ps,
                        t,
                        xs,
                        ws,
                        Ss,
                        vs,
                        o,
                        "Throttled",
                        -0,
                        0
                      ),
                      r
                    ));
                } else Ys(u, n, _s, Ns, Ps, t, xs, ws, Ss, vs, o, null, -0, 0);
              }
              break;
            }
            (r = lc(e, t, !1)), (o = !1);
          }
          Nc(e);
        }
        function Ys(e, t, n, u, r, o, i, l, a, s, c, d, f, p) {
          if (
            ((e.timeoutHandle = -1),
            8192 & (d = t.subtreeFlags) || 16785408 === (16785408 & d))
          ) {
            os(
              t,
              o,
              (d = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: Tt,
              })
            );
            var h =
              (62914560 & o) === o
                ? Ts - ae()
                : (4194048 & o) === o
                ? Os - ae()
                : 0;
            if (
              null !==
              (h = (function (e, t) {
                return (
                  e.stylesheets && 0 === e.count && sf(e, e.stylesheets),
                  0 < e.count || 0 < e.imgCount
                    ? function (n) {
                        var u = setTimeout(function () {
                          if (
                            (e.stylesheets && sf(e, e.stylesheets), e.unsuspend)
                          ) {
                            var t = e.unsuspend;
                            (e.unsuspend = null), t();
                          }
                        }, 6e4 + t);
                        0 < e.imgBytes &&
                          0 === of &&
                          (of =
                            62500 *
                            (function () {
                              if (
                                "function" ===
                                typeof performance.getEntriesByType
                              ) {
                                for (
                                  var e = 0,
                                    t = 0,
                                    n =
                                      performance.getEntriesByType("resource"),
                                    u = 0;
                                  u < n.length;
                                  u++
                                ) {
                                  var r = n[u],
                                    o = r.transferSize,
                                    i = r.initiatorType,
                                    l = r.duration;
                                  if (o && l && pd(i)) {
                                    for (
                                      i = 0, l = r.responseEnd, u += 1;
                                      u < n.length;
                                      u++
                                    ) {
                                      var a = n[u],
                                        s = a.startTime;
                                      if (s > l) break;
                                      var c = a.transferSize,
                                        d = a.initiatorType;
                                      c &&
                                        pd(d) &&
                                        (i +=
                                          c *
                                          ((a = a.responseEnd) < l
                                            ? 1
                                            : (l - s) / (a - s)));
                                    }
                                    if (
                                      (--u,
                                      (t += (8 * (o + i)) / (r.duration / 1e3)),
                                      10 < ++e)
                                    )
                                      break;
                                  }
                                }
                                if (0 < e) return t / e / 1e6;
                              }
                              return navigator.connection &&
                                "number" ===
                                  typeof (e = navigator.connection.downlink)
                                ? e
                                : 5;
                            })());
                        var r = setTimeout(function () {
                          if (
                            ((e.waitingForImages = !1),
                            0 === e.count &&
                              (e.stylesheets && sf(e, e.stylesheets),
                              e.unsuspend))
                          ) {
                            var t = e.unsuspend;
                            (e.unsuspend = null), t();
                          }
                        }, (e.imgBytes > of ? 50 : 800) + t);
                        return (
                          (e.unsuspend = n),
                          function () {
                            (e.unsuspend = null),
                              clearTimeout(u),
                              clearTimeout(r);
                          }
                        );
                      }
                    : null
                );
              })(d, h))
            )
              return (
                (js = o),
                (e.cancelPendingCommit = h(
                  Dc.bind(null, e, t, o, n, u, r, i, l, a, c, d, null, f, p)
                )),
                void Gs(e, o, i, !s)
              );
          }
          Dc(e, t, o, n, u, r, i, l, a);
        }
        function Js(e) {
          for (var t = e; ; ) {
            var n = t.tag;
            if (
              (0 === n || 11 === n || 15 === n) &&
              16384 & t.flags &&
              null !== (n = t.updateQueue) &&
              null !== (n = n.stores)
            )
              for (var u = 0; u < n.length; u++) {
                var r = n[u],
                  o = r.getSnapshot;
                r = r.value;
                try {
                  if (!Gn(o(), r)) return !1;
                } catch (i) {
                  return !1;
                }
              }
            if (((n = t.child), 16384 & t.subtreeFlags && null !== n))
              (n.return = t), (t = n);
            else {
              if (t === e) break;
              for (; null === t.sibling; ) {
                if (null === t.return || t.return === e) return !0;
                t = t.return;
              }
              (t.sibling.return = t.return), (t = t.sibling);
            }
          }
          return !0;
        }
        function Gs(e, t, n, u) {
          (t &= ~ks),
            (t &= ~ws),
            (e.suspendedLanes |= t),
            (e.pingedLanes &= ~t),
            u && (e.warmLanes |= t),
            (u = e.expirationTimes);
          for (var r = t; 0 < r; ) {
            var o = 31 - Fe(r),
              i = 1 << o;
            (u[o] = -1), (r &= ~i);
          }
          0 !== n && Oe(e, n, t);
        }
        function Zs() {
          return 0 !== (6 & ps) || (Lc(0, !1), !1);
        }
        function ec() {
          if (null !== Ds) {
            if (0 === gs) var e = Ds.return;
            else
              (Ar = br = null), li((e = Ds)), (lo = null), (ao = 0), (e = Ds);
            for (; null !== e; ) Da(e.alternate, e), (e = e.return);
            Ds = null;
          }
        }
        function tc(e, t) {
          var n = e.timeoutHandle;
          -1 !== n && ((e.timeoutHandle = -1), Ed(n)),
            null !== (n = e.cancelPendingCommit) &&
              ((e.cancelPendingCommit = null), n()),
            (js = 0),
            ec(),
            (hs = e),
            (Ds = n = ju(e.current, null)),
            (ms = t),
            (gs = 0),
            (ys = null),
            (vs = !1),
            (Fs = Se(e, t)),
            (Cs = !1),
            (Ss = xs = ks = ws = As = bs = 0),
            (_s = Bs = null),
            (Ps = !1),
            0 !== (8 & t) && (t |= 32 & t);
          var u = e.entangledLanes;
          if (0 !== u)
            for (e = e.entanglements, u &= t; 0 < u; ) {
              var r = 31 - Fe(u),
                o = 1 << r;
              (t |= e[r]), (u &= ~o);
            }
          return (Es = t), _u(), n;
        }
        function nc(e, t) {
          (qo = null),
            (I.H = Dl),
            t === Jr || t === Zr
              ? ((t = oo()), (gs = 3))
              : t === Gr
              ? ((t = oo()), (gs = 4))
              : (gs =
                  t === Tl
                    ? 8
                    : null !== t &&
                      "object" === typeof t &&
                      "function" === typeof t.then
                    ? 6
                    : 1),
            (ys = t),
            null === Ds && ((bs = 1), xl(e, Ku(t, e.current)));
        }
        function uc() {
          var e = Oo.current;
          return (
            null === e ||
            ((4194048 & ms) === ms
              ? null === Io
              : ((62914560 & ms) === ms || 0 !== (536870912 & ms)) && e === Io)
          );
        }
        function rc() {
          var e = I.H;
          return (I.H = Dl), null === e ? Dl : e;
        }
        function oc() {
          var e = I.A;
          return (I.A = ds), e;
        }
        function ic() {
          (bs = 4),
            vs || ((4194048 & ms) !== ms && null !== Oo.current) || (Fs = !0),
            (0 === (134217727 & As) && 0 === (134217727 & ws)) ||
              null === hs ||
              Gs(hs, ms, xs, !1);
        }
        function lc(e, t, n) {
          var u = ps;
          ps |= 2;
          var r = rc(),
            o = oc();
          (hs === e && ms === t) || ((Ns = null), tc(e, t)), (t = !1);
          var i = bs;
          e: for (;;)
            try {
              if (0 !== gs && null !== Ds) {
                var l = Ds,
                  a = ys;
                switch (gs) {
                  case 8:
                    ec(), (i = 6);
                    break e;
                  case 3:
                  case 2:
                  case 9:
                  case 6:
                    null === Oo.current && (t = !0);
                    var s = gs;
                    if (((gs = 0), (ys = null), fc(e, l, a, s), n && Fs)) {
                      i = 0;
                      break e;
                    }
                    break;
                  default:
                    (s = gs), (gs = 0), (ys = null), fc(e, l, a, s);
                }
              }
              ac(), (i = bs);
              break;
            } catch (c) {
              nc(e, c);
            }
          return (
            t && e.shellSuspendCounter++,
            (Ar = br = null),
            (ps = u),
            (I.H = r),
            (I.A = o),
            null === Ds && ((hs = null), (ms = 0), _u()),
            i
          );
        }
        function ac() {
          for (; null !== Ds; ) cc(Ds);
        }
        function sc() {
          for (; null !== Ds && !ie(); ) cc(Ds);
        }
        function cc(e) {
          var t = ia(e.alternate, e, Es);
          (e.memoizedProps = e.pendingProps), null === t ? pc(e) : (Ds = t);
        }
        function dc(e) {
          var t = e,
            n = t.alternate;
          switch (t.tag) {
            case 15:
            case 0:
              t = Wl(n, t, t.pendingProps, t.type, void 0, ms);
              break;
            case 11:
              t = Wl(n, t, t.pendingProps, t.type.render, t.ref, ms);
              break;
            case 5:
              li(t);
            default:
              Da(n, t), (t = ia(n, (t = Ds = Uu(t, Es)), Es));
          }
          (e.memoizedProps = e.pendingProps), null === t ? pc(e) : (Ds = t);
        }
        function fc(e, t, n, u) {
          (Ar = br = null), li(t), (lo = null), (ao = 0);
          var r = t.return;
          try {
            if (
              (function (e, t, n, u, r) {
                if (
                  ((n.flags |= 32768),
                  null !== u &&
                    "object" === typeof u &&
                    "function" === typeof u.then)
                ) {
                  if (
                    (null !== (t = n.alternate) && Br(t, n, r, !0),
                    null !== (n = Oo.current))
                  ) {
                    switch (n.tag) {
                      case 31:
                      case 13:
                        return (
                          null === Io
                            ? ic()
                            : null === n.alternate && 0 === bs && (bs = 3),
                          (n.flags &= -257),
                          (n.flags |= 65536),
                          (n.lanes = r),
                          u === eo
                            ? (n.flags |= 16384)
                            : (null === (t = n.updateQueue)
                                ? (n.updateQueue = new Set([u]))
                                : t.add(u),
                              Ac(e, u, r)),
                          !1
                        );
                      case 22:
                        return (
                          (n.flags |= 65536),
                          u === eo
                            ? (n.flags |= 16384)
                            : (null === (t = n.updateQueue)
                                ? ((t = {
                                    transitions: null,
                                    markerInstances: null,
                                    retryQueue: new Set([u]),
                                  }),
                                  (n.updateQueue = t))
                                : null === (n = t.retryQueue)
                                ? (t.retryQueue = new Set([u]))
                                : n.add(u),
                              Ac(e, u, r)),
                          !1
                        );
                    }
                    throw Error(i(435, n.tag));
                  }
                  return Ac(e, u, r), ic(), !1;
                }
                if (dr)
                  return (
                    null !== (t = Oo.current)
                      ? (0 === (65536 & t.flags) && (t.flags |= 256),
                        (t.flags |= 65536),
                        (t.lanes = r),
                        u !== hr &&
                          Cr(Ku((e = Error(i(422), { cause: u })), n)))
                      : (u !== hr &&
                          Cr(Ku((t = Error(i(423), { cause: u })), n)),
                        ((e = e.current.alternate).flags |= 65536),
                        (r &= -r),
                        (e.lanes |= r),
                        (u = Ku(u, n)),
                        Eo(e, (r = Bl(e.stateNode, u, r))),
                        4 !== bs && (bs = 2)),
                    !1
                  );
                var o = Error(i(520), { cause: u });
                if (
                  ((o = Ku(o, n)),
                  null === Bs ? (Bs = [o]) : Bs.push(o),
                  4 !== bs && (bs = 2),
                  null === t)
                )
                  return !0;
                (u = Ku(u, n)), (n = t);
                do {
                  switch (n.tag) {
                    case 3:
                      return (
                        (n.flags |= 65536),
                        (e = r & -r),
                        (n.lanes |= e),
                        Eo(n, (e = Bl(n.stateNode, u, e))),
                        !1
                      );
                    case 1:
                      if (
                        ((t = n.type),
                        (o = n.stateNode),
                        0 === (128 & n.flags) &&
                          ("function" === typeof t.getDerivedStateFromError ||
                            (null !== o &&
                              "function" === typeof o.componentDidCatch &&
                              (null === Ls || !Ls.has(o)))))
                      )
                        return (
                          (n.flags |= 65536),
                          (r &= -r),
                          (n.lanes |= r),
                          Pl((r = _l(r)), e, n, u),
                          Eo(n, r),
                          !1
                        );
                  }
                  n = n.return;
                } while (null !== n);
                return !1;
              })(e, r, t, n, ms)
            )
              return (bs = 1), xl(e, Ku(n, e.current)), void (Ds = null);
          } catch (o) {
            if (null !== r) throw ((Ds = r), o);
            return (bs = 1), xl(e, Ku(n, e.current)), void (Ds = null);
          }
          32768 & t.flags
            ? (dr || 1 === u
                ? (e = !0)
                : Fs || 0 !== (536870912 & ms)
                ? (e = !1)
                : ((vs = e = !0),
                  (2 === u || 9 === u || 3 === u || 6 === u) &&
                    null !== (u = Oo.current) &&
                    13 === u.tag &&
                    (u.flags |= 16384)),
              hc(t, e))
            : pc(t);
        }
        function pc(e) {
          var t = e;
          do {
            if (0 !== (32768 & t.flags)) return void hc(t, vs);
            e = t.return;
            var n = pa(t.alternate, t, Es);
            if (null !== n) return void (Ds = n);
            if (null !== (t = t.sibling)) return void (Ds = t);
            Ds = t = e;
          } while (null !== t);
          0 === bs && (bs = 5);
        }
        function hc(e, t) {
          do {
            var n = ha(e.alternate, e);
            if (null !== n) return (n.flags &= 32767), void (Ds = n);
            if (
              (null !== (n = e.return) &&
                ((n.flags |= 32768),
                (n.subtreeFlags = 0),
                (n.deletions = null)),
              !t && null !== (e = e.sibling))
            )
              return void (Ds = e);
            Ds = e = n;
          } while (null !== e);
          (bs = 6), (Ds = null);
        }
        function Dc(e, t, n, u, r, o, l, a, s) {
          e.cancelPendingCommit = null;
          do {
            Fc();
          } while (0 !== Rs);
          if (0 !== (6 & ps)) throw Error(i(327));
          if (null !== t) {
            if (t === e.current) throw Error(i(177));
            if (
              ((o = t.lanes | t.childLanes),
              (function (e, t, n, u, r, o) {
                var i = e.pendingLanes;
                (e.pendingLanes = n),
                  (e.suspendedLanes = 0),
                  (e.pingedLanes = 0),
                  (e.warmLanes = 0),
                  (e.expiredLanes &= n),
                  (e.entangledLanes &= n),
                  (e.errorRecoveryDisabledLanes &= n),
                  (e.shellSuspendCounter = 0);
                var l = e.entanglements,
                  a = e.expirationTimes,
                  s = e.hiddenUpdates;
                for (n = i & ~n; 0 < n; ) {
                  var c = 31 - Fe(n),
                    d = 1 << c;
                  (l[c] = 0), (a[c] = -1);
                  var f = s[c];
                  if (null !== f)
                    for (s[c] = null, c = 0; c < f.length; c++) {
                      var p = f[c];
                      null !== p && (p.lane &= -536870913);
                    }
                  n &= ~d;
                }
                0 !== u && Oe(e, u, 0),
                  0 !== o &&
                    0 === r &&
                    0 !== e.tag &&
                    (e.suspendedLanes |= o & ~(i & ~t));
              })(e, n, (o |= Bu), l, a, s),
              e === hs && ((Ds = hs = null), (ms = 0)),
              (Ms = t),
              (zs = e),
              (js = n),
              (Us = o),
              (Hs = r),
              (qs = u),
              0 !== (10256 & t.subtreeFlags) || 0 !== (10256 & t.flags)
                ? ((e.callbackNode = null),
                  (e.callbackPriority = 0),
                  re(fe, function () {
                    return Cc(), null;
                  }))
                : ((e.callbackNode = null), (e.callbackPriority = 0)),
              (u = 0 !== (13878 & t.flags)),
              0 !== (13878 & t.subtreeFlags) || u)
            ) {
              (u = I.T),
                (I.T = null),
                (r = N.p),
                (N.p = 2),
                (l = ps),
                (ps |= 4);
              try {
                !(function (e, t) {
                  if (((e = e.containerInfo), (hd = Ff), ru((e = uu(e))))) {
                    if ("selectionStart" in e)
                      var n = { start: e.selectionStart, end: e.selectionEnd };
                    else
                      e: {
                        var u =
                          (n =
                            ((n = e.ownerDocument) && n.defaultView) || window)
                            .getSelection && n.getSelection();
                        if (u && 0 !== u.rangeCount) {
                          n = u.anchorNode;
                          var r = u.anchorOffset,
                            o = u.focusNode;
                          u = u.focusOffset;
                          try {
                            n.nodeType, o.nodeType;
                          } catch (m) {
                            n = null;
                            break e;
                          }
                          var l = 0,
                            a = -1,
                            s = -1,
                            c = 0,
                            d = 0,
                            f = e,
                            p = null;
                          t: for (;;) {
                            for (
                              var h;
                              f !== n ||
                                (0 !== r && 3 !== f.nodeType) ||
                                (a = l + r),
                                f !== o ||
                                  (0 !== u && 3 !== f.nodeType) ||
                                  (s = l + u),
                                3 === f.nodeType && (l += f.nodeValue.length),
                                null !== (h = f.firstChild);

                            )
                              (p = f), (f = h);
                            for (;;) {
                              if (f === e) break t;
                              if (
                                (p === n && ++c === r && (a = l),
                                p === o && ++d === u && (s = l),
                                null !== (h = f.nextSibling))
                              )
                                break;
                              p = (f = p).parentNode;
                            }
                            f = h;
                          }
                          n =
                            -1 === a || -1 === s ? null : { start: a, end: s };
                        } else n = null;
                      }
                    n = n || { start: 0, end: 0 };
                  } else n = null;
                  for (
                    Dd = { focusedElem: e, selectionRange: n }, Ff = !1, Oa = t;
                    null !== Oa;

                  )
                    if (
                      ((e = (t = Oa).child),
                      0 !== (1028 & t.subtreeFlags) && null !== e)
                    )
                      (e.return = t), (Oa = e);
                    else
                      for (; null !== Oa; ) {
                        switch (
                          ((o = (t = Oa).alternate), (e = t.flags), t.tag)
                        ) {
                          case 0:
                            if (
                              0 !== (4 & e) &&
                              null !==
                                (e =
                                  null !== (e = t.updateQueue)
                                    ? e.events
                                    : null)
                            )
                              for (n = 0; n < e.length; n++)
                                (r = e[n]).ref.impl = r.nextImpl;
                            break;
                          case 11:
                          case 15:
                          case 5:
                          case 26:
                          case 27:
                          case 6:
                          case 4:
                          case 17:
                            break;
                          case 1:
                            if (0 !== (1024 & e) && null !== o) {
                              (e = void 0),
                                (n = t),
                                (r = o.memoizedProps),
                                (o = o.memoizedState),
                                (u = n.stateNode);
                              try {
                                var D = bl(n.type, r);
                                (e = u.getSnapshotBeforeUpdate(D, o)),
                                  (u.__reactInternalSnapshotBeforeUpdate = e);
                              } catch (g) {
                                bc(n, n.return, g);
                              }
                            }
                            break;
                          case 3:
                            if (0 !== (1024 & e))
                              if (
                                9 ===
                                (n = (e = t.stateNode.containerInfo).nodeType)
                              )
                                Bd(e);
                              else if (1 === n)
                                switch (e.nodeName) {
                                  case "HEAD":
                                  case "HTML":
                                  case "BODY":
                                    Bd(e);
                                    break;
                                  default:
                                    e.textContent = "";
                                }
                            break;
                          default:
                            if (0 !== (1024 & e)) throw Error(i(163));
                        }
                        if (null !== (e = t.sibling)) {
                          (e.return = t.return), (Oa = e);
                          break;
                        }
                        Oa = t.return;
                      }
                })(e, t);
              } finally {
                (ps = l), (N.p = r), (I.T = u);
              }
            }
            (Rs = 1), mc(), gc(), yc();
          }
        }
        function mc() {
          if (1 === Rs) {
            Rs = 0;
            var e = zs,
              t = Ms,
              n = 0 !== (13878 & t.flags);
            if (0 !== (13878 & t.subtreeFlags) || n) {
              (n = I.T), (I.T = null);
              var u = N.p;
              N.p = 2;
              var r = ps;
              ps |= 4;
              try {
                Wa(t, e);
                var o = Dd,
                  i = uu(e.containerInfo),
                  l = o.focusedElem,
                  a = o.selectionRange;
                if (
                  i !== l &&
                  l &&
                  l.ownerDocument &&
                  nu(l.ownerDocument.documentElement, l)
                ) {
                  if (null !== a && ru(l)) {
                    var s = a.start,
                      c = a.end;
                    if ((void 0 === c && (c = s), "selectionStart" in l))
                      (l.selectionStart = s),
                        (l.selectionEnd = Math.min(c, l.value.length));
                    else {
                      var d = l.ownerDocument || document,
                        f = (d && d.defaultView) || window;
                      if (f.getSelection) {
                        var p = f.getSelection(),
                          h = l.textContent.length,
                          D = Math.min(a.start, h),
                          m = void 0 === a.end ? D : Math.min(a.end, h);
                        !p.extend && D > m && ((i = m), (m = D), (D = i));
                        var g = tu(l, D),
                          y = tu(l, m);
                        if (
                          g &&
                          y &&
                          (1 !== p.rangeCount ||
                            p.anchorNode !== g.node ||
                            p.anchorOffset !== g.offset ||
                            p.focusNode !== y.node ||
                            p.focusOffset !== y.offset)
                        ) {
                          var v = d.createRange();
                          v.setStart(g.node, g.offset),
                            p.removeAllRanges(),
                            D > m
                              ? (p.addRange(v), p.extend(y.node, y.offset))
                              : (v.setEnd(y.node, y.offset), p.addRange(v));
                        }
                      }
                    }
                  }
                  for (d = [], p = l; (p = p.parentNode); )
                    1 === p.nodeType &&
                      d.push({
                        element: p,
                        left: p.scrollLeft,
                        top: p.scrollTop,
                      });
                  for (
                    "function" === typeof l.focus && l.focus(), l = 0;
                    l < d.length;
                    l++
                  ) {
                    var F = d[l];
                    (F.element.scrollLeft = F.left),
                      (F.element.scrollTop = F.top);
                  }
                }
                (Ff = !!hd), (Dd = hd = null);
              } finally {
                (ps = r), (N.p = u), (I.T = n);
              }
            }
            (e.current = t), (Rs = 2);
          }
        }
        function gc() {
          if (2 === Rs) {
            Rs = 0;
            var e = zs,
              t = Ms,
              n = 0 !== (8772 & t.flags);
            if (0 !== (8772 & t.subtreeFlags) || n) {
              (n = I.T), (I.T = null);
              var u = N.p;
              N.p = 2;
              var r = ps;
              ps |= 4;
              try {
                Ia(e, t.alternate, t);
              } finally {
                (ps = r), (N.p = u), (I.T = n);
              }
            }
            Rs = 3;
          }
        }
        function yc() {
          if (4 === Rs || 3 === Rs) {
            (Rs = 0), le();
            var e = zs,
              t = Ms,
              n = js,
              u = qs;
            0 !== (10256 & t.subtreeFlags) || 0 !== (10256 & t.flags)
              ? (Rs = 5)
              : ((Rs = 0), (Ms = zs = null), vc(e, e.pendingLanes));
            var r = e.pendingLanes;
            if (
              (0 === r && (Ls = null),
              Re(n),
              (t = t.stateNode),
              ye && "function" === typeof ye.onCommitFiberRoot)
            )
              try {
                ye.onCommitFiberRoot(
                  ge,
                  t,
                  void 0,
                  128 === (128 & t.current.flags)
                );
              } catch (a) {}
            if (null !== u) {
              (t = I.T), (r = N.p), (N.p = 2), (I.T = null);
              try {
                for (var o = e.onRecoverableError, i = 0; i < u.length; i++) {
                  var l = u[i];
                  o(l.value, { componentStack: l.stack });
                }
              } finally {
                (I.T = t), (N.p = r);
              }
            }
            0 !== (3 & js) && Fc(),
              Nc(e),
              (r = e.pendingLanes),
              0 !== (261930 & n) && 0 !== (42 & r)
                ? e === Ws
                  ? Vs++
                  : ((Vs = 0), (Ws = e))
                : (Vs = 0),
              Lc(0, !1);
          }
        }
        function vc(e, t) {
          0 === (e.pooledCacheLanes &= t) &&
            null != (t = e.pooledCache) &&
            ((e.pooledCache = null), jr(t));
        }
        function Fc() {
          return mc(), gc(), yc(), Cc();
        }
        function Cc() {
          if (5 !== Rs) return !1;
          var e = zs,
            t = Us;
          Us = 0;
          var n = Re(js),
            u = I.T,
            r = N.p;
          try {
            (N.p = 32 > n ? 32 : n), (I.T = null), (n = Hs), (Hs = null);
            var o = zs,
              l = js;
            if (((Rs = 0), (Ms = zs = null), (js = 0), 0 !== (6 & ps)))
              throw Error(i(331));
            var a = ps;
            if (
              ((ps |= 4),
              as(o.current),
              es(o, o.current, l, n),
              (ps = a),
              Lc(0, !1),
              ye && "function" === typeof ye.onPostCommitFiberRoot)
            )
              try {
                ye.onPostCommitFiberRoot(ge, o);
              } catch (s) {}
            return !0;
          } finally {
            (N.p = r), (I.T = u), vc(e, t);
          }
        }
        function Ec(e, t, n) {
          (t = Ku(n, t)),
            null !== (e = Fo(e, (t = Bl(e.stateNode, t, 2)), 2)) &&
              (Te(e, 2), Nc(e));
        }
        function bc(e, t, n) {
          if (3 === e.tag) Ec(e, e, n);
          else
            for (; null !== t; ) {
              if (3 === t.tag) {
                Ec(t, e, n);
                break;
              }
              if (1 === t.tag) {
                var u = t.stateNode;
                if (
                  "function" === typeof t.type.getDerivedStateFromError ||
                  ("function" === typeof u.componentDidCatch &&
                    (null === Ls || !Ls.has(u)))
                ) {
                  (e = Ku(n, e)),
                    null !== (u = Fo(t, (n = _l(2)), 2)) &&
                      (Pl(n, u, t, e), Te(u, 2), Nc(u));
                  break;
                }
              }
              t = t.return;
            }
        }
        function Ac(e, t, n) {
          var u = e.pingCache;
          if (null === u) {
            u = e.pingCache = new fs();
            var r = new Set();
            u.set(t, r);
          } else void 0 === (r = u.get(t)) && ((r = new Set()), u.set(t, r));
          r.has(n) ||
            ((Cs = !0), r.add(n), (e = wc.bind(null, e, t, n)), t.then(e, e));
        }
        function wc(e, t, n) {
          var u = e.pingCache;
          null !== u && u.delete(t),
            (e.pingedLanes |= e.suspendedLanes & n),
            (e.warmLanes &= ~n),
            hs === e &&
              (ms & n) === n &&
              (4 === bs ||
              (3 === bs && (62914560 & ms) === ms && 300 > ae() - Ts)
                ? 0 === (2 & ps) && tc(e, 0)
                : (ks |= n),
              Ss === ms && (Ss = 0)),
            Nc(e);
        }
        function kc(e, t) {
          0 === t && (t = _e()), null !== (e = Ou(e, t)) && (Te(e, t), Nc(e));
        }
        function xc(e) {
          var t = e.memoizedState,
            n = 0;
          null !== t && (n = t.retryLane), kc(e, n);
        }
        function Sc(e, t) {
          var n = 0;
          switch (e.tag) {
            case 31:
            case 13:
              var u = e.stateNode,
                r = e.memoizedState;
              null !== r && (n = r.retryLane);
              break;
            case 19:
              u = e.stateNode;
              break;
            case 22:
              u = e.stateNode._retryCache;
              break;
            default:
              throw Error(i(314));
          }
          null !== u && u.delete(t), kc(e, n);
        }
        var Bc = null,
          _c = null,
          Pc = !1,
          Tc = !1,
          Oc = !1,
          Ic = 0;
        function Nc(e) {
          e !== _c &&
            null === e.next &&
            (null === _c ? (Bc = _c = e) : (_c = _c.next = e)),
            (Tc = !0),
            Pc ||
              ((Pc = !0),
              Ad(function () {
                0 !== (6 & ps) ? re(ce, Rc) : zc();
              }));
        }
        function Lc(e, t) {
          if (!Oc && Tc) {
            Oc = !0;
            do {
              for (var n = !1, u = Bc; null !== u; ) {
                if (!t)
                  if (0 !== e) {
                    var r = u.pendingLanes;
                    if (0 === r) var o = 0;
                    else {
                      var i = u.suspendedLanes,
                        l = u.pingedLanes;
                      (o = (1 << (31 - Fe(42 | e) + 1)) - 1),
                        (o =
                          201326741 & (o &= r & ~(i & ~l))
                            ? (201326741 & o) | 1
                            : o
                            ? 2 | o
                            : 0);
                    }
                    0 !== o && ((n = !0), Uc(u, o));
                  } else
                    (o = ms),
                      0 ===
                        (3 &
                          (o = xe(
                            u,
                            u === hs ? o : 0,
                            null !== u.cancelPendingCommit ||
                              -1 !== u.timeoutHandle
                          ))) ||
                        Se(u, o) ||
                        ((n = !0), Uc(u, o));
                u = u.next;
              }
            } while (n);
            Oc = !1;
          }
        }
        function Rc() {
          zc();
        }
        function zc() {
          Tc = Pc = !1;
          var e = 0;
          0 !== Ic &&
            (function () {
              var e = window.event;
              if (e && "popstate" === e.type) return e !== Fd && ((Fd = e), !0);
              return (Fd = null), !1;
            })() &&
            (e = Ic);
          for (var t = ae(), n = null, u = Bc; null !== u; ) {
            var r = u.next,
              o = Mc(u, t);
            0 === o
              ? ((u.next = null),
                null === n ? (Bc = r) : (n.next = r),
                null === r && (_c = n))
              : ((n = u), (0 !== e || 0 !== (3 & o)) && (Tc = !0)),
              (u = r);
          }
          (0 !== Rs && 5 !== Rs) || Lc(e, !1), 0 !== Ic && (Ic = 0);
        }
        function Mc(e, t) {
          for (
            var n = e.suspendedLanes,
              u = e.pingedLanes,
              r = e.expirationTimes,
              o = -62914561 & e.pendingLanes;
            0 < o;

          ) {
            var i = 31 - Fe(o),
              l = 1 << i,
              a = r[i];
            -1 === a
              ? (0 !== (l & n) && 0 === (l & u)) || (r[i] = Be(l, t))
              : a <= t && (e.expiredLanes |= l),
              (o &= ~l);
          }
          if (
            ((n = ms),
            (n = xe(
              e,
              e === (t = hs) ? n : 0,
              null !== e.cancelPendingCommit || -1 !== e.timeoutHandle
            )),
            (u = e.callbackNode),
            0 === n ||
              (e === t && (2 === gs || 9 === gs)) ||
              null !== e.cancelPendingCommit)
          )
            return (
              null !== u && null !== u && oe(u),
              (e.callbackNode = null),
              (e.callbackPriority = 0)
            );
          if (0 === (3 & n) || Se(e, n)) {
            if ((t = n & -n) === e.callbackPriority) return t;
            switch ((null !== u && oe(u), Re(n))) {
              case 2:
              case 8:
                n = de;
                break;
              case 32:
              default:
                n = fe;
                break;
              case 268435456:
                n = he;
            }
            return (
              (u = jc.bind(null, e)),
              (n = re(n, u)),
              (e.callbackPriority = t),
              (e.callbackNode = n),
              t
            );
          }
          return (
            null !== u && null !== u && oe(u),
            (e.callbackPriority = 2),
            (e.callbackNode = null),
            2
          );
        }
        function jc(e, t) {
          if (0 !== Rs && 5 !== Rs)
            return (e.callbackNode = null), (e.callbackPriority = 0), null;
          var n = e.callbackNode;
          if (Fc() && e.callbackNode !== n) return null;
          var u = ms;
          return 0 ===
            (u = xe(
              e,
              e === hs ? u : 0,
              null !== e.cancelPendingCommit || -1 !== e.timeoutHandle
            ))
            ? null
            : (Xs(e, u, t),
              Mc(e, ae()),
              null != e.callbackNode && e.callbackNode === n
                ? jc.bind(null, e)
                : null);
        }
        function Uc(e, t) {
          if (Fc()) return null;
          Xs(e, t, !0);
        }
        function Hc() {
          if (0 === Ic) {
            var e = qr;
            0 === e && ((e = be), 0 === (261888 & (be <<= 1)) && (be = 256)),
              (Ic = e);
          }
          return Ic;
        }
        function qc(e) {
          return null == e || "symbol" === typeof e || "boolean" === typeof e
            ? null
            : "function" === typeof e
            ? e
            : Pt("" + e);
        }
        function Vc(e, t) {
          var n = t.ownerDocument.createElement("input");
          return (
            (n.name = t.name),
            (n.value = t.value),
            e.id && n.setAttribute("form", e.id),
            t.parentNode.insertBefore(n, t),
            (e = new FormData(e)),
            n.parentNode.removeChild(n),
            e
          );
        }
        for (var Wc = 0; Wc < Au.length; Wc++) {
          var $c = Au[Wc];
          wu($c.toLowerCase(), "on" + ($c[0].toUpperCase() + $c.slice(1)));
        }
        wu(mu, "onAnimationEnd"),
          wu(gu, "onAnimationIteration"),
          wu(yu, "onAnimationStart"),
          wu("dblclick", "onDoubleClick"),
          wu("focusin", "onFocus"),
          wu("focusout", "onBlur"),
          wu(vu, "onTransitionRun"),
          wu(Fu, "onTransitionStart"),
          wu(Cu, "onTransitionCancel"),
          wu(Eu, "onTransitionEnd"),
          rt("onMouseEnter", ["mouseout", "mouseover"]),
          rt("onMouseLeave", ["mouseout", "mouseover"]),
          rt("onPointerEnter", ["pointerout", "pointerover"]),
          rt("onPointerLeave", ["pointerout", "pointerover"]),
          ut(
            "onChange",
            "change click focusin focusout input keydown keyup selectionchange".split(
              " "
            )
          ),
          ut(
            "onSelect",
            "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
              " "
            )
          ),
          ut("onBeforeInput", [
            "compositionend",
            "keypress",
            "textInput",
            "paste",
          ]),
          ut(
            "onCompositionEnd",
            "compositionend focusout keydown keypress keyup mousedown".split(
              " "
            )
          ),
          ut(
            "onCompositionStart",
            "compositionstart focusout keydown keypress keyup mousedown".split(
              " "
            )
          ),
          ut(
            "onCompositionUpdate",
            "compositionupdate focusout keydown keypress keyup mousedown".split(
              " "
            )
          );
        var Qc =
            "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
              " "
            ),
          Kc = new Set(
            "beforetoggle cancel close invalid load scroll scrollend toggle"
              .split(" ")
              .concat(Qc)
          );
        function Xc(e, t) {
          t = 0 !== (4 & t);
          for (var n = 0; n < e.length; n++) {
            var u = e[n],
              r = u.event;
            u = u.listeners;
            e: {
              var o = void 0;
              if (t)
                for (var i = u.length - 1; 0 <= i; i--) {
                  var l = u[i],
                    a = l.instance,
                    s = l.currentTarget;
                  if (((l = l.listener), a !== o && r.isPropagationStopped()))
                    break e;
                  (o = l), (r.currentTarget = s);
                  try {
                    o(r);
                  } catch (c) {
                    ku(c);
                  }
                  (r.currentTarget = null), (o = a);
                }
              else
                for (i = 0; i < u.length; i++) {
                  if (
                    ((a = (l = u[i]).instance),
                    (s = l.currentTarget),
                    (l = l.listener),
                    a !== o && r.isPropagationStopped())
                  )
                    break e;
                  (o = l), (r.currentTarget = s);
                  try {
                    o(r);
                  } catch (c) {
                    ku(c);
                  }
                  (r.currentTarget = null), (o = a);
                }
            }
          }
        }
        function Yc(e, t) {
          var n = t[Ve];
          void 0 === n && (n = t[Ve] = new Set());
          var u = e + "__bubble";
          n.has(u) || (ed(t, e, 2, !1), n.add(u));
        }
        function Jc(e, t, n) {
          var u = 0;
          t && (u |= 4), ed(n, e, u, t);
        }
        var Gc = "_reactListening" + Math.random().toString(36).slice(2);
        function Zc(e) {
          if (!e[Gc]) {
            (e[Gc] = !0),
              tt.forEach(function (t) {
                "selectionchange" !== t &&
                  (Kc.has(t) || Jc(t, !1, e), Jc(t, !0, e));
              });
            var t = 9 === e.nodeType ? e : e.ownerDocument;
            null === t || t[Gc] || ((t[Gc] = !0), Jc("selectionchange", !1, t));
          }
        }
        function ed(e, t, n, u) {
          switch (xf(t)) {
            case 2:
              var r = Cf;
              break;
            case 8:
              r = Ef;
              break;
            default:
              r = bf;
          }
          (n = r.bind(null, t, n, e)),
            (r = void 0),
            !Ht ||
              ("touchstart" !== t && "touchmove" !== t && "wheel" !== t) ||
              (r = !0),
            u
              ? void 0 !== r
                ? e.addEventListener(t, n, { capture: !0, passive: r })
                : e.addEventListener(t, n, !0)
              : void 0 !== r
              ? e.addEventListener(t, n, { passive: r })
              : e.addEventListener(t, n, !1);
        }
        function td(e, t, n, u, r) {
          var o = u;
          if (0 === (1 & t) && 0 === (2 & t) && null !== u)
            e: for (;;) {
              if (null === u) return;
              var i = u.tag;
              if (3 === i || 4 === i) {
                var l = u.stateNode.containerInfo;
                if (l === r) break;
                if (4 === i)
                  for (i = u.return; null !== i; ) {
                    var s = i.tag;
                    if ((3 === s || 4 === s) && i.stateNode.containerInfo === r)
                      return;
                    i = i.return;
                  }
                for (; null !== l; ) {
                  if (null === (i = Ye(l))) return;
                  if (5 === (s = i.tag) || 6 === s || 26 === s || 27 === s) {
                    u = o = i;
                    continue e;
                  }
                  l = l.parentNode;
                }
              }
              u = u.return;
            }
          Mt(function () {
            var u = o,
              r = It(n),
              i = [];
            e: {
              var l = bu.get(e);
              if (void 0 !== l) {
                var s = nn,
                  c = e;
                switch (e) {
                  case "keypress":
                    if (0 === Kt(n)) break e;
                  case "keydown":
                  case "keyup":
                    s = yn;
                    break;
                  case "focusin":
                    (c = "focus"), (s = sn);
                    break;
                  case "focusout":
                    (c = "blur"), (s = sn);
                    break;
                  case "beforeblur":
                  case "afterblur":
                    s = sn;
                    break;
                  case "click":
                    if (2 === n.button) break e;
                  case "auxclick":
                  case "dblclick":
                  case "mousedown":
                  case "mousemove":
                  case "mouseup":
                  case "mouseout":
                  case "mouseover":
                  case "contextmenu":
                    s = ln;
                    break;
                  case "drag":
                  case "dragend":
                  case "dragenter":
                  case "dragexit":
                  case "dragleave":
                  case "dragover":
                  case "dragstart":
                  case "drop":
                    s = an;
                    break;
                  case "touchcancel":
                  case "touchend":
                  case "touchmove":
                  case "touchstart":
                    s = Fn;
                    break;
                  case mu:
                  case gu:
                  case yu:
                    s = cn;
                    break;
                  case Eu:
                    s = Cn;
                    break;
                  case "scroll":
                  case "scrollend":
                    s = rn;
                    break;
                  case "wheel":
                    s = En;
                    break;
                  case "copy":
                  case "cut":
                  case "paste":
                    s = dn;
                    break;
                  case "gotpointercapture":
                  case "lostpointercapture":
                  case "pointercancel":
                  case "pointerdown":
                  case "pointermove":
                  case "pointerout":
                  case "pointerover":
                  case "pointerup":
                    s = vn;
                    break;
                  case "toggle":
                  case "beforetoggle":
                    s = bn;
                }
                var d = 0 !== (4 & t),
                  f = !d && ("scroll" === e || "scrollend" === e),
                  p = d ? (null !== l ? l + "Capture" : null) : l;
                d = [];
                for (var h, D = u; null !== D; ) {
                  var m = D;
                  if (
                    ((h = m.stateNode),
                    (5 !== (m = m.tag) && 26 !== m && 27 !== m) ||
                      null === h ||
                      null === p ||
                      (null != (m = jt(D, p)) && d.push(nd(D, m, h))),
                    f)
                  )
                    break;
                  D = D.return;
                }
                0 < d.length &&
                  ((l = new s(l, c, null, n, r)),
                  i.push({ event: l, listeners: d }));
              }
            }
            if (0 === (7 & t)) {
              if (
                ((s = "mouseout" === e || "pointerout" === e),
                (!(l = "mouseover" === e || "pointerover" === e) ||
                  n === Ot ||
                  !(c = n.relatedTarget || n.fromElement) ||
                  (!Ye(c) && !c[qe])) &&
                  (s || l) &&
                  ((l =
                    r.window === r
                      ? r
                      : (l = r.ownerDocument)
                      ? l.defaultView || l.parentWindow
                      : window),
                  s
                    ? ((s = u),
                      null !==
                        (c = (c = n.relatedTarget || n.toElement)
                          ? Ye(c)
                          : null) &&
                        ((f = a(c)),
                        (d = c.tag),
                        c !== f || (5 !== d && 27 !== d && 6 !== d)) &&
                        (c = null))
                    : ((s = null), (c = u)),
                  s !== c))
              ) {
                if (
                  ((d = ln),
                  (m = "onMouseLeave"),
                  (p = "onMouseEnter"),
                  (D = "mouse"),
                  ("pointerout" !== e && "pointerover" !== e) ||
                    ((d = vn),
                    (m = "onPointerLeave"),
                    (p = "onPointerEnter"),
                    (D = "pointer")),
                  (f = null == s ? l : Ge(s)),
                  (h = null == c ? l : Ge(c)),
                  ((l = new d(m, D + "leave", s, n, r)).target = f),
                  (l.relatedTarget = h),
                  (m = null),
                  Ye(r) === u &&
                    (((d = new d(p, D + "enter", c, n, r)).target = h),
                    (d.relatedTarget = f),
                    (m = d)),
                  (f = m),
                  s && c)
                )
                  e: {
                    for (d = rd, D = c, h = 0, m = p = s; m; m = d(m)) h++;
                    m = 0;
                    for (var g = D; g; g = d(g)) m++;
                    for (; 0 < h - m; ) (p = d(p)), h--;
                    for (; 0 < m - h; ) (D = d(D)), m--;
                    for (; h--; ) {
                      if (p === D || (null !== D && p === D.alternate)) {
                        d = p;
                        break e;
                      }
                      (p = d(p)), (D = d(D));
                    }
                    d = null;
                  }
                else d = null;
                null !== s && od(i, l, s, d, !1),
                  null !== c && null !== f && od(i, f, c, d, !0);
              }
              if (
                "select" ===
                  (s =
                    (l = u ? Ge(u) : window).nodeName &&
                    l.nodeName.toLowerCase()) ||
                ("input" === s && "file" === l.type)
              )
                var y = Un;
              else if (Nn(l))
                if (Hn) y = Jn;
                else {
                  y = Xn;
                  var v = Kn;
                }
              else
                !(s = l.nodeName) ||
                "input" !== s.toLowerCase() ||
                ("checkbox" !== l.type && "radio" !== l.type)
                  ? u && St(u.elementType) && (y = Un)
                  : (y = Yn);
              switch (
                (y && (y = y(e, u))
                  ? Ln(i, y, n, r)
                  : (v && v(e, l, u),
                    "focusout" === e &&
                      u &&
                      "number" === l.type &&
                      null != u.memoizedProps.value &&
                      Ft(l, "number", l.value)),
                (v = u ? Ge(u) : window),
                e)
              ) {
                case "focusin":
                  (Nn(v) || "true" === v.contentEditable) &&
                    ((iu = v), (lu = u), (au = null));
                  break;
                case "focusout":
                  au = lu = iu = null;
                  break;
                case "mousedown":
                  su = !0;
                  break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                  (su = !1), cu(i, n, r);
                  break;
                case "selectionchange":
                  if (ou) break;
                case "keydown":
                case "keyup":
                  cu(i, n, r);
              }
              var F;
              if (wn)
                e: {
                  switch (e) {
                    case "compositionstart":
                      var C = "onCompositionStart";
                      break e;
                    case "compositionend":
                      C = "onCompositionEnd";
                      break e;
                    case "compositionupdate":
                      C = "onCompositionUpdate";
                      break e;
                  }
                  C = void 0;
                }
              else
                On
                  ? Pn(e, n) && (C = "onCompositionEnd")
                  : "keydown" === e &&
                    229 === n.keyCode &&
                    (C = "onCompositionStart");
              C &&
                (Sn &&
                  "ko" !== n.locale &&
                  (On || "onCompositionStart" !== C
                    ? "onCompositionEnd" === C && On && (F = Qt())
                    : ((Wt = "value" in (Vt = r) ? Vt.value : Vt.textContent),
                      (On = !0))),
                0 < (v = ud(u, C)).length &&
                  ((C = new fn(C, e, null, n, r)),
                  i.push({ event: C, listeners: v }),
                  F ? (C.data = F) : null !== (F = Tn(n)) && (C.data = F))),
                (F = xn
                  ? (function (e, t) {
                      switch (e) {
                        case "compositionend":
                          return Tn(t);
                        case "keypress":
                          return 32 !== t.which ? null : ((_n = !0), Bn);
                        case "textInput":
                          return (e = t.data) === Bn && _n ? null : e;
                        default:
                          return null;
                      }
                    })(e, n)
                  : (function (e, t) {
                      if (On)
                        return "compositionend" === e || (!wn && Pn(e, t))
                          ? ((e = Qt()), ($t = Wt = Vt = null), (On = !1), e)
                          : null;
                      switch (e) {
                        case "paste":
                        default:
                          return null;
                        case "keypress":
                          if (
                            !(t.ctrlKey || t.altKey || t.metaKey) ||
                            (t.ctrlKey && t.altKey)
                          ) {
                            if (t.char && 1 < t.char.length) return t.char;
                            if (t.which) return String.fromCharCode(t.which);
                          }
                          return null;
                        case "compositionend":
                          return Sn && "ko" !== t.locale ? null : t.data;
                      }
                    })(e, n)) &&
                  0 < (C = ud(u, "onBeforeInput")).length &&
                  ((v = new fn("onBeforeInput", "beforeinput", null, n, r)),
                  i.push({ event: v, listeners: C }),
                  (v.data = F)),
                (function (e, t, n, u, r) {
                  if ("submit" === t && n && n.stateNode === r) {
                    var o = qc((r[He] || null).action),
                      i = u.submitter;
                    i &&
                      null !==
                        (t = (t = i[He] || null)
                          ? qc(t.formAction)
                          : i.getAttribute("formAction")) &&
                      ((o = t), (i = null));
                    var l = new nn("action", "action", null, u, r);
                    e.push({
                      event: l,
                      listeners: [
                        {
                          instance: null,
                          listener: function () {
                            if (u.defaultPrevented) {
                              if (0 !== Ic) {
                                var e = i ? Vc(r, i) : new FormData(r);
                                tl(
                                  n,
                                  {
                                    pending: !0,
                                    data: e,
                                    method: r.method,
                                    action: o,
                                  },
                                  null,
                                  e
                                );
                              }
                            } else
                              "function" === typeof o &&
                                (l.preventDefault(),
                                (e = i ? Vc(r, i) : new FormData(r)),
                                tl(
                                  n,
                                  {
                                    pending: !0,
                                    data: e,
                                    method: r.method,
                                    action: o,
                                  },
                                  o,
                                  e
                                ));
                          },
                          currentTarget: r,
                        },
                      ],
                    });
                  }
                })(i, e, u, n, r);
            }
            Xc(i, t);
          });
        }
        function nd(e, t, n) {
          return { instance: e, listener: t, currentTarget: n };
        }
        function ud(e, t) {
          for (var n = t + "Capture", u = []; null !== e; ) {
            var r = e,
              o = r.stateNode;
            if (
              ((5 !== (r = r.tag) && 26 !== r && 27 !== r) ||
                null === o ||
                (null != (r = jt(e, n)) && u.unshift(nd(e, r, o)),
                null != (r = jt(e, t)) && u.push(nd(e, r, o))),
              3 === e.tag)
            )
              return u;
            e = e.return;
          }
          return [];
        }
        function rd(e) {
          if (null === e) return null;
          do {
            e = e.return;
          } while (e && 5 !== e.tag && 27 !== e.tag);
          return e || null;
        }
        function od(e, t, n, u, r) {
          for (var o = t._reactName, i = []; null !== n && n !== u; ) {
            var l = n,
              a = l.alternate,
              s = l.stateNode;
            if (((l = l.tag), null !== a && a === u)) break;
            (5 !== l && 26 !== l && 27 !== l) ||
              null === s ||
              ((a = s),
              r
                ? null != (s = jt(n, o)) && i.unshift(nd(n, s, a))
                : r || (null != (s = jt(n, o)) && i.push(nd(n, s, a)))),
              (n = n.return);
          }
          0 !== i.length && e.push({ event: t, listeners: i });
        }
        var id = /\r\n?/g,
          ld = /\u0000|\uFFFD/g;
        function ad(e) {
          return ("string" === typeof e ? e : "" + e)
            .replace(id, "\n")
            .replace(ld, "");
        }
        function sd(e, t) {
          return (t = ad(t)), ad(e) === t;
        }
        function cd(e, t, n, u, r, o) {
          switch (n) {
            case "children":
              "string" === typeof u
                ? "body" === t || ("textarea" === t && "" === u) || At(e, u)
                : ("number" === typeof u || "bigint" === typeof u) &&
                  "body" !== t &&
                  At(e, "" + u);
              break;
            case "className":
              st(e, "class", u);
              break;
            case "tabIndex":
              st(e, "tabindex", u);
              break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
              st(e, n, u);
              break;
            case "style":
              xt(e, u, o);
              break;
            case "data":
              if ("object" !== t) {
                st(e, "data", u);
                break;
              }
            case "src":
            case "href":
              if ("" === u && ("a" !== t || "href" !== n)) {
                e.removeAttribute(n);
                break;
              }
              if (
                null == u ||
                "function" === typeof u ||
                "symbol" === typeof u ||
                "boolean" === typeof u
              ) {
                e.removeAttribute(n);
                break;
              }
              (u = Pt("" + u)), e.setAttribute(n, u);
              break;
            case "action":
            case "formAction":
              if ("function" === typeof u) {
                e.setAttribute(
                  n,
                  "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
                );
                break;
              }
              if (
                ("function" === typeof o &&
                  ("formAction" === n
                    ? ("input" !== t && cd(e, t, "name", r.name, r, null),
                      cd(e, t, "formEncType", r.formEncType, r, null),
                      cd(e, t, "formMethod", r.formMethod, r, null),
                      cd(e, t, "formTarget", r.formTarget, r, null))
                    : (cd(e, t, "encType", r.encType, r, null),
                      cd(e, t, "method", r.method, r, null),
                      cd(e, t, "target", r.target, r, null))),
                null == u || "symbol" === typeof u || "boolean" === typeof u)
              ) {
                e.removeAttribute(n);
                break;
              }
              (u = Pt("" + u)), e.setAttribute(n, u);
              break;
            case "onClick":
              null != u && (e.onclick = Tt);
              break;
            case "onScroll":
              null != u && Yc("scroll", e);
              break;
            case "onScrollEnd":
              null != u && Yc("scrollend", e);
              break;
            case "dangerouslySetInnerHTML":
              if (null != u) {
                if ("object" !== typeof u || !("__html" in u))
                  throw Error(i(61));
                if (null != (n = u.__html)) {
                  if (null != r.children) throw Error(i(60));
                  e.innerHTML = n;
                }
              }
              break;
            case "multiple":
              e.multiple =
                u && "function" !== typeof u && "symbol" !== typeof u;
              break;
            case "muted":
              e.muted = u && "function" !== typeof u && "symbol" !== typeof u;
              break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
            case "autoFocus":
              break;
            case "xlinkHref":
              if (
                null == u ||
                "function" === typeof u ||
                "boolean" === typeof u ||
                "symbol" === typeof u
              ) {
                e.removeAttribute("xlink:href");
                break;
              }
              (n = Pt("" + u)),
                e.setAttributeNS(
                  "http://www.w3.org/1999/xlink",
                  "xlink:href",
                  n
                );
              break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
              null != u && "function" !== typeof u && "symbol" !== typeof u
                ? e.setAttribute(n, "" + u)
                : e.removeAttribute(n);
              break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
              u && "function" !== typeof u && "symbol" !== typeof u
                ? e.setAttribute(n, "")
                : e.removeAttribute(n);
              break;
            case "capture":
            case "download":
              !0 === u
                ? e.setAttribute(n, "")
                : !1 !== u &&
                  null != u &&
                  "function" !== typeof u &&
                  "symbol" !== typeof u
                ? e.setAttribute(n, u)
                : e.removeAttribute(n);
              break;
            case "cols":
            case "rows":
            case "size":
            case "span":
              null != u &&
              "function" !== typeof u &&
              "symbol" !== typeof u &&
              !isNaN(u) &&
              1 <= u
                ? e.setAttribute(n, u)
                : e.removeAttribute(n);
              break;
            case "rowSpan":
            case "start":
              null == u ||
              "function" === typeof u ||
              "symbol" === typeof u ||
              isNaN(u)
                ? e.removeAttribute(n)
                : e.setAttribute(n, u);
              break;
            case "popover":
              Yc("beforetoggle", e), Yc("toggle", e), at(e, "popover", u);
              break;
            case "xlinkActuate":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:actuate", u);
              break;
            case "xlinkArcrole":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", u);
              break;
            case "xlinkRole":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:role", u);
              break;
            case "xlinkShow":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:show", u);
              break;
            case "xlinkTitle":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:title", u);
              break;
            case "xlinkType":
              ct(e, "http://www.w3.org/1999/xlink", "xlink:type", u);
              break;
            case "xmlBase":
              ct(e, "http://www.w3.org/XML/1998/namespace", "xml:base", u);
              break;
            case "xmlLang":
              ct(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", u);
              break;
            case "xmlSpace":
              ct(e, "http://www.w3.org/XML/1998/namespace", "xml:space", u);
              break;
            case "is":
              at(e, "is", u);
              break;
            case "innerText":
            case "textContent":
              break;
            default:
              (!(2 < n.length) ||
                ("o" !== n[0] && "O" !== n[0]) ||
                ("n" !== n[1] && "N" !== n[1])) &&
                at(e, (n = Bt.get(n) || n), u);
          }
        }
        function dd(e, t, n, u, r, o) {
          switch (n) {
            case "style":
              xt(e, u, o);
              break;
            case "dangerouslySetInnerHTML":
              if (null != u) {
                if ("object" !== typeof u || !("__html" in u))
                  throw Error(i(61));
                if (null != (n = u.__html)) {
                  if (null != r.children) throw Error(i(60));
                  e.innerHTML = n;
                }
              }
              break;
            case "children":
              "string" === typeof u
                ? At(e, u)
                : ("number" === typeof u || "bigint" === typeof u) &&
                  At(e, "" + u);
              break;
            case "onScroll":
              null != u && Yc("scroll", e);
              break;
            case "onScrollEnd":
              null != u && Yc("scrollend", e);
              break;
            case "onClick":
              null != u && (e.onclick = Tt);
              break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
            case "innerText":
            case "textContent":
              break;
            default:
              nt.hasOwnProperty(n) ||
                ("o" !== n[0] ||
                "n" !== n[1] ||
                ((r = n.endsWith("Capture")),
                (t = n.slice(2, r ? n.length - 7 : void 0)),
                "function" ===
                  typeof (o = null != (o = e[He] || null) ? o[n] : null) &&
                  e.removeEventListener(t, o, r),
                "function" !== typeof u)
                  ? n in e
                    ? (e[n] = u)
                    : !0 === u
                    ? e.setAttribute(n, "")
                    : at(e, n, u)
                  : ("function" !== typeof o &&
                      null !== o &&
                      (n in e
                        ? (e[n] = null)
                        : e.hasAttribute(n) && e.removeAttribute(n)),
                    e.addEventListener(t, u, r)));
          }
        }
        function fd(e, t, n) {
          switch (t) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
              break;
            case "img":
              Yc("error", e), Yc("load", e);
              var u,
                r = !1,
                o = !1;
              for (u in n)
                if (n.hasOwnProperty(u)) {
                  var l = n[u];
                  if (null != l)
                    switch (u) {
                      case "src":
                        r = !0;
                        break;
                      case "srcSet":
                        o = !0;
                        break;
                      case "children":
                      case "dangerouslySetInnerHTML":
                        throw Error(i(137, t));
                      default:
                        cd(e, t, u, l, n, null);
                    }
                }
              return (
                o && cd(e, t, "srcSet", n.srcSet, n, null),
                void (r && cd(e, t, "src", n.src, n, null))
              );
            case "input":
              Yc("invalid", e);
              var a = (u = l = o = null),
                s = null,
                c = null;
              for (r in n)
                if (n.hasOwnProperty(r)) {
                  var d = n[r];
                  if (null != d)
                    switch (r) {
                      case "name":
                        o = d;
                        break;
                      case "type":
                        l = d;
                        break;
                      case "checked":
                        s = d;
                        break;
                      case "defaultChecked":
                        c = d;
                        break;
                      case "value":
                        u = d;
                        break;
                      case "defaultValue":
                        a = d;
                        break;
                      case "children":
                      case "dangerouslySetInnerHTML":
                        if (null != d) throw Error(i(137, t));
                        break;
                      default:
                        cd(e, t, r, d, n, null);
                    }
                }
              return void vt(e, u, a, s, c, l, o, !1);
            case "select":
              for (o in (Yc("invalid", e), (r = l = u = null), n))
                if (n.hasOwnProperty(o) && null != (a = n[o]))
                  switch (o) {
                    case "value":
                      u = a;
                      break;
                    case "defaultValue":
                      l = a;
                      break;
                    case "multiple":
                      r = a;
                    default:
                      cd(e, t, o, a, n, null);
                  }
              return (
                (t = u),
                (n = l),
                (e.multiple = !!r),
                void (null != t
                  ? Ct(e, !!r, t, !1)
                  : null != n && Ct(e, !!r, n, !0))
              );
            case "textarea":
              for (l in (Yc("invalid", e), (u = o = r = null), n))
                if (n.hasOwnProperty(l) && null != (a = n[l]))
                  switch (l) {
                    case "value":
                      r = a;
                      break;
                    case "defaultValue":
                      o = a;
                      break;
                    case "children":
                      u = a;
                      break;
                    case "dangerouslySetInnerHTML":
                      if (null != a) throw Error(i(91));
                      break;
                    default:
                      cd(e, t, l, a, n, null);
                  }
              return void bt(e, r, o, u);
            case "option":
              for (s in n)
                if (n.hasOwnProperty(s) && null != (r = n[s]))
                  if ("selected" === s)
                    e.selected =
                      r && "function" !== typeof r && "symbol" !== typeof r;
                  else cd(e, t, s, r, n, null);
              return;
            case "dialog":
              Yc("beforetoggle", e),
                Yc("toggle", e),
                Yc("cancel", e),
                Yc("close", e);
              break;
            case "iframe":
            case "object":
              Yc("load", e);
              break;
            case "video":
            case "audio":
              for (r = 0; r < Qc.length; r++) Yc(Qc[r], e);
              break;
            case "image":
              Yc("error", e), Yc("load", e);
              break;
            case "details":
              Yc("toggle", e);
              break;
            case "embed":
            case "source":
            case "link":
              Yc("error", e), Yc("load", e);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
              for (c in n)
                if (n.hasOwnProperty(c) && null != (r = n[c]))
                  switch (c) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                      throw Error(i(137, t));
                    default:
                      cd(e, t, c, r, n, null);
                  }
              return;
            default:
              if (St(t)) {
                for (d in n)
                  n.hasOwnProperty(d) &&
                    void 0 !== (r = n[d]) &&
                    dd(e, t, d, r, n, void 0);
                return;
              }
          }
          for (a in n)
            n.hasOwnProperty(a) &&
              null != (r = n[a]) &&
              cd(e, t, a, r, n, null);
        }
        function pd(e) {
          switch (e) {
            case "css":
            case "script":
            case "font":
            case "img":
            case "image":
            case "input":
            case "link":
              return !0;
            default:
              return !1;
          }
        }
        var hd = null,
          Dd = null;
        function md(e) {
          return 9 === e.nodeType ? e : e.ownerDocument;
        }
        function gd(e) {
          switch (e) {
            case "http://www.w3.org/2000/svg":
              return 1;
            case "http://www.w3.org/1998/Math/MathML":
              return 2;
            default:
              return 0;
          }
        }
        function yd(e, t) {
          if (0 === e)
            switch (t) {
              case "svg":
                return 1;
              case "math":
                return 2;
              default:
                return 0;
            }
          return 1 === e && "foreignObject" === t ? 0 : e;
        }
        function vd(e, t) {
          return (
            "textarea" === e ||
            "noscript" === e ||
            "string" === typeof t.children ||
            "number" === typeof t.children ||
            "bigint" === typeof t.children ||
            ("object" === typeof t.dangerouslySetInnerHTML &&
              null !== t.dangerouslySetInnerHTML &&
              null != t.dangerouslySetInnerHTML.__html)
          );
        }
        var Fd = null;
        var Cd = "function" === typeof setTimeout ? setTimeout : void 0,
          Ed = "function" === typeof clearTimeout ? clearTimeout : void 0,
          bd = "function" === typeof Promise ? Promise : void 0,
          Ad =
            "function" === typeof queueMicrotask
              ? queueMicrotask
              : "undefined" !== typeof bd
              ? function (e) {
                  return bd.resolve(null).then(e).catch(wd);
                }
              : Cd;
        function wd(e) {
          setTimeout(function () {
            throw e;
          });
        }
        function kd(e) {
          return "head" === e;
        }
        function xd(e, t) {
          var n = t,
            u = 0;
          do {
            var r = n.nextSibling;
            if ((e.removeChild(n), r && 8 === r.nodeType))
              if ("/$" === (n = r.data) || "/&" === n) {
                if (0 === u) return e.removeChild(r), void Wf(t);
                u--;
              } else if (
                "$" === n ||
                "$?" === n ||
                "$~" === n ||
                "$!" === n ||
                "&" === n
              )
                u++;
              else if ("html" === n) zd(e.ownerDocument.documentElement);
              else if ("head" === n) {
                zd((n = e.ownerDocument.head));
                for (var o = n.firstChild; o; ) {
                  var i = o.nextSibling,
                    l = o.nodeName;
                  o[Ke] ||
                    "SCRIPT" === l ||
                    "STYLE" === l ||
                    ("LINK" === l && "stylesheet" === o.rel.toLowerCase()) ||
                    n.removeChild(o),
                    (o = i);
                }
              } else "body" === n && zd(e.ownerDocument.body);
            n = r;
          } while (n);
          Wf(t);
        }
        function Sd(e, t) {
          var n = e;
          e = 0;
          do {
            var u = n.nextSibling;
            if (
              (1 === n.nodeType
                ? t
                  ? ((n._stashedDisplay = n.style.display),
                    (n.style.display = "none"))
                  : ((n.style.display = n._stashedDisplay || ""),
                    "" === n.getAttribute("style") &&
                      n.removeAttribute("style"))
                : 3 === n.nodeType &&
                  (t
                    ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
                    : (n.nodeValue = n._stashedText || "")),
              u && 8 === u.nodeType)
            )
              if ("/$" === (n = u.data)) {
                if (0 === e) break;
                e--;
              } else
                ("$" !== n && "$?" !== n && "$~" !== n && "$!" !== n) || e++;
            n = u;
          } while (n);
        }
        function Bd(e) {
          var t = e.firstChild;
          for (t && 10 === t.nodeType && (t = t.nextSibling); t; ) {
            var n = t;
            switch (((t = t.nextSibling), n.nodeName)) {
              case "HTML":
              case "HEAD":
              case "BODY":
                Bd(n), Xe(n);
                continue;
              case "SCRIPT":
              case "STYLE":
                continue;
              case "LINK":
                if ("stylesheet" === n.rel.toLowerCase()) continue;
            }
            e.removeChild(n);
          }
        }
        function _d(e, t) {
          for (; 8 !== e.nodeType; ) {
            if (
              (1 !== e.nodeType ||
                "INPUT" !== e.nodeName ||
                "hidden" !== e.type) &&
              !t
            )
              return null;
            if (null === (e = Od(e.nextSibling))) return null;
          }
          return e;
        }
        function Pd(e) {
          return "$?" === e.data || "$~" === e.data;
        }
        function Td(e) {
          return (
            "$!" === e.data ||
            ("$?" === e.data && "loading" !== e.ownerDocument.readyState)
          );
        }
        function Od(e) {
          for (; null != e; e = e.nextSibling) {
            var t = e.nodeType;
            if (1 === t || 3 === t) break;
            if (8 === t) {
              if (
                "$" === (t = e.data) ||
                "$!" === t ||
                "$?" === t ||
                "$~" === t ||
                "&" === t ||
                "F!" === t ||
                "F" === t
              )
                break;
              if ("/$" === t || "/&" === t) return null;
            }
          }
          return e;
        }
        var Id = null;
        function Nd(e) {
          e = e.nextSibling;
          for (var t = 0; e; ) {
            if (8 === e.nodeType) {
              var n = e.data;
              if ("/$" === n || "/&" === n) {
                if (0 === t) return Od(e.nextSibling);
                t--;
              } else
                ("$" !== n &&
                  "$!" !== n &&
                  "$?" !== n &&
                  "$~" !== n &&
                  "&" !== n) ||
                  t++;
            }
            e = e.nextSibling;
          }
          return null;
        }
        function Ld(e) {
          e = e.previousSibling;
          for (var t = 0; e; ) {
            if (8 === e.nodeType) {
              var n = e.data;
              if (
                "$" === n ||
                "$!" === n ||
                "$?" === n ||
                "$~" === n ||
                "&" === n
              ) {
                if (0 === t) return e;
                t--;
              } else ("/$" !== n && "/&" !== n) || t++;
            }
            e = e.previousSibling;
          }
          return null;
        }
        function Rd(e, t, n) {
          switch (((t = md(n)), e)) {
            case "html":
              if (!(e = t.documentElement)) throw Error(i(452));
              return e;
            case "head":
              if (!(e = t.head)) throw Error(i(453));
              return e;
            case "body":
              if (!(e = t.body)) throw Error(i(454));
              return e;
            default:
              throw Error(i(451));
          }
        }
        function zd(e) {
          for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
          Xe(e);
        }
        var Md = new Map(),
          jd = new Set();
        function Ud(e) {
          return "function" === typeof e.getRootNode
            ? e.getRootNode()
            : 9 === e.nodeType
            ? e
            : e.ownerDocument;
        }
        var Hd = N.d;
        N.d = {
          f: function () {
            var e = Hd.f(),
              t = Zs();
            return e || t;
          },
          r: function (e) {
            var t = Je(e);
            null !== t && 5 === t.tag && "form" === t.type ? ul(t) : Hd.r(e);
          },
          D: function (e) {
            Hd.D(e), Vd("dns-prefetch", e, null);
          },
          C: function (e, t) {
            Hd.C(e, t), Vd("preconnect", e, t);
          },
          L: function (e, t, n) {
            Hd.L(e, t, n);
            var u = qd;
            if (u && e && t) {
              var r = 'link[rel="preload"][as="' + gt(t) + '"]';
              "image" === t && n && n.imageSrcSet
                ? ((r += '[imagesrcset="' + gt(n.imageSrcSet) + '"]'),
                  "string" === typeof n.imageSizes &&
                    (r += '[imagesizes="' + gt(n.imageSizes) + '"]'))
                : (r += '[href="' + gt(e) + '"]');
              var o = r;
              switch (t) {
                case "style":
                  o = $d(e);
                  break;
                case "script":
                  o = Xd(e);
              }
              Md.has(o) ||
                ((e = p(
                  {
                    rel: "preload",
                    href: "image" === t && n && n.imageSrcSet ? void 0 : e,
                    as: t,
                  },
                  n
                )),
                Md.set(o, e),
                null !== u.querySelector(r) ||
                  ("style" === t && u.querySelector(Qd(o))) ||
                  ("script" === t && u.querySelector(Yd(o))) ||
                  (fd((t = u.createElement("link")), "link", e),
                  et(t),
                  u.head.appendChild(t)));
            }
          },
          m: function (e, t) {
            Hd.m(e, t);
            var n = qd;
            if (n && e) {
              var u = t && "string" === typeof t.as ? t.as : "script",
                r =
                  'link[rel="modulepreload"][as="' +
                  gt(u) +
                  '"][href="' +
                  gt(e) +
                  '"]',
                o = r;
              switch (u) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                  o = Xd(e);
              }
              if (
                !Md.has(o) &&
                ((e = p({ rel: "modulepreload", href: e }, t)),
                Md.set(o, e),
                null === n.querySelector(r))
              ) {
                switch (u) {
                  case "audioworklet":
                  case "paintworklet":
                  case "serviceworker":
                  case "sharedworker":
                  case "worker":
                  case "script":
                    if (n.querySelector(Yd(o))) return;
                }
                fd((u = n.createElement("link")), "link", e),
                  et(u),
                  n.head.appendChild(u);
              }
            }
          },
          X: function (e, t) {
            Hd.X(e, t);
            var n = qd;
            if (n && e) {
              var u = Ze(n).hoistableScripts,
                r = Xd(e),
                o = u.get(r);
              o ||
                ((o = n.querySelector(Yd(r))) ||
                  ((e = p({ src: e, async: !0 }, t)),
                  (t = Md.get(r)) && ef(e, t),
                  et((o = n.createElement("script"))),
                  fd(o, "link", e),
                  n.head.appendChild(o)),
                (o = { type: "script", instance: o, count: 1, state: null }),
                u.set(r, o));
            }
          },
          S: function (e, t, n) {
            Hd.S(e, t, n);
            var u = qd;
            if (u && e) {
              var r = Ze(u).hoistableStyles,
                o = $d(e);
              t = t || "default";
              var i = r.get(o);
              if (!i) {
                var l = { loading: 0, preload: null };
                if ((i = u.querySelector(Qd(o)))) l.loading = 5;
                else {
                  (e = p(
                    { rel: "stylesheet", href: e, "data-precedence": t },
                    n
                  )),
                    (n = Md.get(o)) && Zd(e, n);
                  var a = (i = u.createElement("link"));
                  et(a),
                    fd(a, "link", e),
                    (a._p = new Promise(function (e, t) {
                      (a.onload = e), (a.onerror = t);
                    })),
                    a.addEventListener("load", function () {
                      l.loading |= 1;
                    }),
                    a.addEventListener("error", function () {
                      l.loading |= 2;
                    }),
                    (l.loading |= 4),
                    Gd(i, t, u);
                }
                (i = { type: "stylesheet", instance: i, count: 1, state: l }),
                  r.set(o, i);
              }
            }
          },
          M: function (e, t) {
            Hd.M(e, t);
            var n = qd;
            if (n && e) {
              var u = Ze(n).hoistableScripts,
                r = Xd(e),
                o = u.get(r);
              o ||
                ((o = n.querySelector(Yd(r))) ||
                  ((e = p({ src: e, async: !0, type: "module" }, t)),
                  (t = Md.get(r)) && ef(e, t),
                  et((o = n.createElement("script"))),
                  fd(o, "link", e),
                  n.head.appendChild(o)),
                (o = { type: "script", instance: o, count: 1, state: null }),
                u.set(r, o));
            }
          },
        };
        var qd = "undefined" === typeof document ? null : document;
        function Vd(e, t, n) {
          var u = qd;
          if (u && "string" === typeof t && t) {
            var r = gt(t);
            (r = 'link[rel="' + e + '"][href="' + r + '"]'),
              "string" === typeof n && (r += '[crossorigin="' + n + '"]'),
              jd.has(r) ||
                (jd.add(r),
                (e = { rel: e, crossOrigin: n, href: t }),
                null === u.querySelector(r) &&
                  (fd((t = u.createElement("link")), "link", e),
                  et(t),
                  u.head.appendChild(t)));
          }
        }
        function Wd(e, t, n, u) {
          var r,
            o,
            l,
            a,
            s = (s = $.current) ? Ud(s) : null;
          if (!s) throw Error(i(446));
          switch (e) {
            case "meta":
            case "title":
              return null;
            case "style":
              return "string" === typeof n.precedence &&
                "string" === typeof n.href
                ? ((t = $d(n.href)),
                  (u = (n = Ze(s).hoistableStyles).get(t)) ||
                    ((u = {
                      type: "style",
                      instance: null,
                      count: 0,
                      state: null,
                    }),
                    n.set(t, u)),
                  u)
                : { type: "void", instance: null, count: 0, state: null };
            case "link":
              if (
                "stylesheet" === n.rel &&
                "string" === typeof n.href &&
                "string" === typeof n.precedence
              ) {
                e = $d(n.href);
                var c = Ze(s).hoistableStyles,
                  d = c.get(e);
                if (
                  (d ||
                    ((s = s.ownerDocument || s),
                    (d = {
                      type: "stylesheet",
                      instance: null,
                      count: 0,
                      state: { loading: 0, preload: null },
                    }),
                    c.set(e, d),
                    (c = s.querySelector(Qd(e))) &&
                      !c._p &&
                      ((d.instance = c), (d.state.loading = 5)),
                    Md.has(e) ||
                      ((n = {
                        rel: "preload",
                        as: "style",
                        href: n.href,
                        crossOrigin: n.crossOrigin,
                        integrity: n.integrity,
                        media: n.media,
                        hrefLang: n.hrefLang,
                        referrerPolicy: n.referrerPolicy,
                      }),
                      Md.set(e, n),
                      c ||
                        ((r = s),
                        (o = e),
                        (l = n),
                        (a = d.state),
                        r.querySelector(
                          'link[rel="preload"][as="style"][' + o + "]"
                        )
                          ? (a.loading = 1)
                          : ((o = r.createElement("link")),
                            (a.preload = o),
                            o.addEventListener("load", function () {
                              return (a.loading |= 1);
                            }),
                            o.addEventListener("error", function () {
                              return (a.loading |= 2);
                            }),
                            fd(o, "link", l),
                            et(o),
                            r.head.appendChild(o))))),
                  t && null === u)
                )
                  throw Error(i(528, ""));
                return d;
              }
              if (t && null !== u) throw Error(i(529, ""));
              return null;
            case "script":
              return (
                (t = n.async),
                "string" === typeof (n = n.src) &&
                t &&
                "function" !== typeof t &&
                "symbol" !== typeof t
                  ? ((t = Xd(n)),
                    (u = (n = Ze(s).hoistableScripts).get(t)) ||
                      ((u = {
                        type: "script",
                        instance: null,
                        count: 0,
                        state: null,
                      }),
                      n.set(t, u)),
                    u)
                  : { type: "void", instance: null, count: 0, state: null }
              );
            default:
              throw Error(i(444, e));
          }
        }
        function $d(e) {
          return 'href="' + gt(e) + '"';
        }
        function Qd(e) {
          return 'link[rel="stylesheet"][' + e + "]";
        }
        function Kd(e) {
          return p({}, e, {
            "data-precedence": e.precedence,
            precedence: null,
          });
        }
        function Xd(e) {
          return '[src="' + gt(e) + '"]';
        }
        function Yd(e) {
          return "script[async]" + e;
        }
        function Jd(e, t, n) {
          if ((t.count++, null === t.instance))
            switch (t.type) {
              case "style":
                var u = e.querySelector(
                  'style[data-href~="' + gt(n.href) + '"]'
                );
                if (u) return (t.instance = u), et(u), u;
                var r = p({}, n, {
                  "data-href": n.href,
                  "data-precedence": n.precedence,
                  href: null,
                  precedence: null,
                });
                return (
                  et((u = (e.ownerDocument || e).createElement("style"))),
                  fd(u, "style", r),
                  Gd(u, n.precedence, e),
                  (t.instance = u)
                );
              case "stylesheet":
                r = $d(n.href);
                var o = e.querySelector(Qd(r));
                if (o)
                  return (t.state.loading |= 4), (t.instance = o), et(o), o;
                (u = Kd(n)),
                  (r = Md.get(r)) && Zd(u, r),
                  et((o = (e.ownerDocument || e).createElement("link")));
                var l = o;
                return (
                  (l._p = new Promise(function (e, t) {
                    (l.onload = e), (l.onerror = t);
                  })),
                  fd(o, "link", u),
                  (t.state.loading |= 4),
                  Gd(o, n.precedence, e),
                  (t.instance = o)
                );
              case "script":
                return (
                  (o = Xd(n.src)),
                  (r = e.querySelector(Yd(o)))
                    ? ((t.instance = r), et(r), r)
                    : ((u = n),
                      (r = Md.get(o)) && ef((u = p({}, n)), r),
                      et(
                        (r = (e = e.ownerDocument || e).createElement("script"))
                      ),
                      fd(r, "link", u),
                      e.head.appendChild(r),
                      (t.instance = r))
                );
              case "void":
                return null;
              default:
                throw Error(i(443, t.type));
            }
          else
            "stylesheet" === t.type &&
              0 === (4 & t.state.loading) &&
              ((u = t.instance),
              (t.state.loading |= 4),
              Gd(u, n.precedence, e));
          return t.instance;
        }
        function Gd(e, t, n) {
          for (
            var u = n.querySelectorAll(
                'link[rel="stylesheet"][data-precedence],style[data-precedence]'
              ),
              r = u.length ? u[u.length - 1] : null,
              o = r,
              i = 0;
            i < u.length;
            i++
          ) {
            var l = u[i];
            if (l.dataset.precedence === t) o = l;
            else if (o !== r) break;
          }
          o
            ? o.parentNode.insertBefore(e, o.nextSibling)
            : (t = 9 === n.nodeType ? n.head : n).insertBefore(e, t.firstChild);
        }
        function Zd(e, t) {
          null == e.crossOrigin && (e.crossOrigin = t.crossOrigin),
            null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
            null == e.title && (e.title = t.title);
        }
        function ef(e, t) {
          null == e.crossOrigin && (e.crossOrigin = t.crossOrigin),
            null == e.referrerPolicy && (e.referrerPolicy = t.referrerPolicy),
            null == e.integrity && (e.integrity = t.integrity);
        }
        var tf = null;
        function nf(e, t, n) {
          if (null === tf) {
            var u = new Map(),
              r = (tf = new Map());
            r.set(n, u);
          } else (u = (r = tf).get(n)) || ((u = new Map()), r.set(n, u));
          if (u.has(e)) return u;
          for (
            u.set(e, null), n = n.getElementsByTagName(e), r = 0;
            r < n.length;
            r++
          ) {
            var o = n[r];
            if (
              !(
                o[Ke] ||
                o[Ue] ||
                ("link" === e && "stylesheet" === o.getAttribute("rel"))
              ) &&
              "http://www.w3.org/2000/svg" !== o.namespaceURI
            ) {
              var i = o.getAttribute(t) || "";
              i = e + i;
              var l = u.get(i);
              l ? l.push(o) : u.set(i, [o]);
            }
          }
          return u;
        }
        function uf(e, t, n) {
          (e = e.ownerDocument || e).head.insertBefore(
            n,
            "title" === t ? e.querySelector("head > title") : null
          );
        }
        function rf(e) {
          return "stylesheet" !== e.type || 0 !== (3 & e.state.loading);
        }
        var of = 0;
        function lf() {
          if (
            (this.count--,
            0 === this.count && (0 === this.imgCount || !this.waitingForImages))
          )
            if (this.stylesheets) sf(this, this.stylesheets);
            else if (this.unsuspend) {
              var e = this.unsuspend;
              (this.unsuspend = null), e();
            }
        }
        var af = null;
        function sf(e, t) {
          (e.stylesheets = null),
            null !== e.unsuspend &&
              (e.count++,
              (af = new Map()),
              t.forEach(cf, e),
              (af = null),
              lf.call(e));
        }
        function cf(e, t) {
          if (!(4 & t.state.loading)) {
            var n = af.get(e);
            if (n) var u = n.get(null);
            else {
              (n = new Map()), af.set(e, n);
              for (
                var r = e.querySelectorAll(
                    "link[data-precedence],style[data-precedence]"
                  ),
                  o = 0;
                o < r.length;
                o++
              ) {
                var i = r[o];
                ("LINK" !== i.nodeName &&
                  "not all" === i.getAttribute("media")) ||
                  (n.set(i.dataset.precedence, i), (u = i));
              }
              u && n.set(null, u);
            }
            (i = (r = t.instance).getAttribute("data-precedence")),
              (o = n.get(i) || u) === u && n.set(null, r),
              n.set(i, r),
              this.count++,
              (u = lf.bind(this)),
              r.addEventListener("load", u),
              r.addEventListener("error", u),
              o
                ? o.parentNode.insertBefore(r, o.nextSibling)
                : (e = 9 === e.nodeType ? e.head : e).insertBefore(
                    r,
                    e.firstChild
                  ),
              (t.state.loading |= 4);
          }
        }
        var df = {
          $$typeof: C,
          Provider: null,
          Consumer: null,
          _currentValue: L,
          _currentValue2: L,
          _threadCount: 0,
        };
        function ff(e, t, n, u, r, o, i, l, a) {
          (this.tag = 1),
            (this.containerInfo = e),
            (this.pingCache = this.current = this.pendingChildren = null),
            (this.timeoutHandle = -1),
            (this.callbackNode =
              this.next =
              this.pendingContext =
              this.context =
              this.cancelPendingCommit =
                null),
            (this.callbackPriority = 0),
            (this.expirationTimes = Pe(-1)),
            (this.entangledLanes =
              this.shellSuspendCounter =
              this.errorRecoveryDisabledLanes =
              this.expiredLanes =
              this.warmLanes =
              this.pingedLanes =
              this.suspendedLanes =
              this.pendingLanes =
                0),
            (this.entanglements = Pe(0)),
            (this.hiddenUpdates = Pe(null)),
            (this.identifierPrefix = u),
            (this.onUncaughtError = r),
            (this.onCaughtError = o),
            (this.onRecoverableError = i),
            (this.pooledCache = null),
            (this.pooledCacheLanes = 0),
            (this.formState = a),
            (this.incompleteTransitions = new Map());
        }
        function pf(e, t, n, u, r, o, i, l, a, s, c, d) {
          return (
            (e = new ff(e, t, n, i, a, s, c, d, l)),
            (t = 1),
            !0 === o && (t |= 24),
            (o = zu(3, null, null, t)),
            (e.current = o),
            (o.stateNode = e),
            (t = Mr()).refCount++,
            (e.pooledCache = t),
            t.refCount++,
            (o.memoizedState = { element: u, isDehydrated: n, cache: t }),
            go(o),
            e
          );
        }
        function hf(e) {
          return e ? (e = Lu) : Lu;
        }
        function Df(e, t, n, u, r, o) {
          (r = hf(r)),
            null === u.context ? (u.context = r) : (u.pendingContext = r),
            ((u = vo(t)).payload = { element: n }),
            null !== (o = void 0 === o ? null : o) && (u.callback = o),
            null !== (n = Fo(e, u, t)) && (Ks(n, 0, t), Co(n, e, t));
        }
        function mf(e, t) {
          if (null !== (e = e.memoizedState) && null !== e.dehydrated) {
            var n = e.retryLane;
            e.retryLane = 0 !== n && n < t ? n : t;
          }
        }
        function gf(e, t) {
          mf(e, t), (e = e.alternate) && mf(e, t);
        }
        function yf(e) {
          if (13 === e.tag || 31 === e.tag) {
            var t = Ou(e, 67108864);
            null !== t && Ks(t, 0, 67108864), gf(e, 67108864);
          }
        }
        function vf(e) {
          if (13 === e.tag || 31 === e.tag) {
            var t = $s(),
              n = Ou(e, (t = Le(t)));
            null !== n && Ks(n, 0, t), gf(e, t);
          }
        }
        var Ff = !0;
        function Cf(e, t, n, u) {
          var r = I.T;
          I.T = null;
          var o = N.p;
          try {
            (N.p = 2), bf(e, t, n, u);
          } finally {
            (N.p = o), (I.T = r);
          }
        }
        function Ef(e, t, n, u) {
          var r = I.T;
          I.T = null;
          var o = N.p;
          try {
            (N.p = 8), bf(e, t, n, u);
          } finally {
            (N.p = o), (I.T = r);
          }
        }
        function bf(e, t, n, u) {
          if (Ff) {
            var r = Af(u);
            if (null === r) td(e, t, u, wf, n), Lf(e, u);
            else if (
              (function (e, t, n, u, r) {
                switch (t) {
                  case "focusin":
                    return (Bf = Rf(Bf, e, t, n, u, r)), !0;
                  case "dragenter":
                    return (_f = Rf(_f, e, t, n, u, r)), !0;
                  case "mouseover":
                    return (Pf = Rf(Pf, e, t, n, u, r)), !0;
                  case "pointerover":
                    var o = r.pointerId;
                    return Tf.set(o, Rf(Tf.get(o) || null, e, t, n, u, r)), !0;
                  case "gotpointercapture":
                    return (
                      (o = r.pointerId),
                      Of.set(o, Rf(Of.get(o) || null, e, t, n, u, r)),
                      !0
                    );
                }
                return !1;
              })(r, e, t, n, u)
            )
              u.stopPropagation();
            else if ((Lf(e, u), 4 & t && -1 < Nf.indexOf(e))) {
              for (; null !== r; ) {
                var o = Je(r);
                if (null !== o)
                  switch (o.tag) {
                    case 3:
                      if (
                        (o = o.stateNode).current.memoizedState.isDehydrated
                      ) {
                        var i = ke(o.pendingLanes);
                        if (0 !== i) {
                          var l = o;
                          for (
                            l.pendingLanes |= 2, l.entangledLanes |= 2;
                            i;

                          ) {
                            var a = 1 << (31 - Fe(i));
                            (l.entanglements[1] |= a), (i &= ~a);
                          }
                          Nc(o),
                            0 === (6 & ps) && ((Is = ae() + 500), Lc(0, !1));
                        }
                      }
                      break;
                    case 31:
                    case 13:
                      null !== (l = Ou(o, 2)) && Ks(l, 0, 2), Zs(), gf(o, 2);
                  }
                if ((null === (o = Af(u)) && td(e, t, u, wf, n), o === r))
                  break;
                r = o;
              }
              null !== r && u.stopPropagation();
            } else td(e, t, u, null, n);
          }
        }
        function Af(e) {
          return kf((e = It(e)));
        }
        var wf = null;
        function kf(e) {
          if (((wf = null), null !== (e = Ye(e)))) {
            var t = a(e);
            if (null === t) e = null;
            else {
              var n = t.tag;
              if (13 === n) {
                if (null !== (e = s(t))) return e;
                e = null;
              } else if (31 === n) {
                if (null !== (e = c(t))) return e;
                e = null;
              } else if (3 === n) {
                if (t.stateNode.current.memoizedState.isDehydrated)
                  return 3 === t.tag ? t.stateNode.containerInfo : null;
                e = null;
              } else t !== e && (e = null);
            }
          }
          return (wf = e), null;
        }
        function xf(e) {
          switch (e) {
            case "beforetoggle":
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
            case "toggle":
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
              return 2;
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
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
              return 8;
            case "message":
              switch (se()) {
                case ce:
                  return 2;
                case de:
                  return 8;
                case fe:
                case pe:
                  return 32;
                case he:
                  return 268435456;
                default:
                  return 32;
              }
            default:
              return 32;
          }
        }
        var Sf = !1,
          Bf = null,
          _f = null,
          Pf = null,
          Tf = new Map(),
          Of = new Map(),
          If = [],
          Nf =
            "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
              " "
            );
        function Lf(e, t) {
          switch (e) {
            case "focusin":
            case "focusout":
              Bf = null;
              break;
            case "dragenter":
            case "dragleave":
              _f = null;
              break;
            case "mouseover":
            case "mouseout":
              Pf = null;
              break;
            case "pointerover":
            case "pointerout":
              Tf.delete(t.pointerId);
              break;
            case "gotpointercapture":
            case "lostpointercapture":
              Of.delete(t.pointerId);
          }
        }
        function Rf(e, t, n, u, r, o) {
          return null === e || e.nativeEvent !== o
            ? ((e = {
                blockedOn: t,
                domEventName: n,
                eventSystemFlags: u,
                nativeEvent: o,
                targetContainers: [r],
              }),
              null !== t && null !== (t = Je(t)) && yf(t),
              e)
            : ((e.eventSystemFlags |= u),
              (t = e.targetContainers),
              null !== r && -1 === t.indexOf(r) && t.push(r),
              e);
        }
        function zf(e) {
          var t = Ye(e.target);
          if (null !== t) {
            var n = a(t);
            if (null !== n)
              if (13 === (t = n.tag)) {
                if (null !== (t = s(n)))
                  return (
                    (e.blockedOn = t),
                    void Me(e.priority, function () {
                      vf(n);
                    })
                  );
              } else if (31 === t) {
                if (null !== (t = c(n)))
                  return (
                    (e.blockedOn = t),
                    void Me(e.priority, function () {
                      vf(n);
                    })
                  );
              } else if (
                3 === t &&
                n.stateNode.current.memoizedState.isDehydrated
              )
                return void (e.blockedOn =
                  3 === n.tag ? n.stateNode.containerInfo : null);
          }
          e.blockedOn = null;
        }
        function Mf(e) {
          if (null !== e.blockedOn) return !1;
          for (var t = e.targetContainers; 0 < t.length; ) {
            var n = Af(e.nativeEvent);
            if (null !== n)
              return null !== (t = Je(n)) && yf(t), (e.blockedOn = n), !1;
            var u = new (n = e.nativeEvent).constructor(n.type, n);
            (Ot = u), n.target.dispatchEvent(u), (Ot = null), t.shift();
          }
          return !0;
        }
        function jf(e, t, n) {
          Mf(e) && n.delete(t);
        }
        function Uf() {
          (Sf = !1),
            null !== Bf && Mf(Bf) && (Bf = null),
            null !== _f && Mf(_f) && (_f = null),
            null !== Pf && Mf(Pf) && (Pf = null),
            Tf.forEach(jf),
            Of.forEach(jf);
        }
        function Hf(e, t) {
          e.blockedOn === t &&
            ((e.blockedOn = null),
            Sf ||
              ((Sf = !0),
              u.unstable_scheduleCallback(u.unstable_NormalPriority, Uf)));
        }
        var qf = null;
        function Vf(e) {
          qf !== e &&
            ((qf = e),
            u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
              qf === e && (qf = null);
              for (var t = 0; t < e.length; t += 3) {
                var n = e[t],
                  u = e[t + 1],
                  r = e[t + 2];
                if ("function" !== typeof u) {
                  if (null === kf(u || n)) continue;
                  break;
                }
                var o = Je(n);
                null !== o &&
                  (e.splice(t, 3),
                  (t -= 3),
                  tl(
                    o,
                    { pending: !0, data: r, method: n.method, action: u },
                    u,
                    r
                  ));
              }
            }));
        }
        function Wf(e) {
          function t(t) {
            return Hf(t, e);
          }
          null !== Bf && Hf(Bf, e),
            null !== _f && Hf(_f, e),
            null !== Pf && Hf(Pf, e),
            Tf.forEach(t),
            Of.forEach(t);
          for (var n = 0; n < If.length; n++) {
            var u = If[n];
            u.blockedOn === e && (u.blockedOn = null);
          }
          for (; 0 < If.length && null === (n = If[0]).blockedOn; )
            zf(n), null === n.blockedOn && If.shift();
          if (null != (n = (e.ownerDocument || e).$$reactFormReplay))
            for (u = 0; u < n.length; u += 3) {
              var r = n[u],
                o = n[u + 1],
                i = r[He] || null;
              if ("function" === typeof o) i || Vf(n);
              else if (i) {
                var l = null;
                if (o && o.hasAttribute("formAction")) {
                  if (((r = o), (i = o[He] || null))) l = i.formAction;
                  else if (null !== kf(r)) continue;
                } else l = i.action;
                "function" === typeof l
                  ? (n[u + 1] = l)
                  : (n.splice(u, 3), (u -= 3)),
                  Vf(n);
              }
            }
        }
        function $f() {
          function e(e) {
            e.canIntercept &&
              "react-transition" === e.info &&
              e.intercept({
                handler: function () {
                  return new Promise(function (e) {
                    return (r = e);
                  });
                },
                focusReset: "manual",
                scroll: "manual",
              });
          }
          function t() {
            null !== r && (r(), (r = null)), u || setTimeout(n, 20);
          }
          function n() {
            if (!u && !navigation.transition) {
              var e = navigation.currentEntry;
              e &&
                null != e.url &&
                navigation.navigate(e.url, {
                  state: e.getState(),
                  info: "react-transition",
                  history: "replace",
                });
            }
          }
          if ("object" === typeof navigation) {
            var u = !1,
              r = null;
            return (
              navigation.addEventListener("navigate", e),
              navigation.addEventListener("navigatesuccess", t),
              navigation.addEventListener("navigateerror", t),
              setTimeout(n, 100),
              function () {
                (u = !0),
                  navigation.removeEventListener("navigate", e),
                  navigation.removeEventListener("navigatesuccess", t),
                  navigation.removeEventListener("navigateerror", t),
                  null !== r && (r(), (r = null));
              }
            );
          }
        }
        function Qf(e) {
          this._internalRoot = e;
        }
        function Kf(e) {
          this._internalRoot = e;
        }
        (Kf.prototype.render = Qf.prototype.render =
          function (e) {
            var t = this._internalRoot;
            if (null === t) throw Error(i(409));
            Df(t.current, $s(), e, t, null, null);
          }),
          (Kf.prototype.unmount = Qf.prototype.unmount =
            function () {
              var e = this._internalRoot;
              if (null !== e) {
                this._internalRoot = null;
                var t = e.containerInfo;
                Df(e.current, 2, null, e, null, null), Zs(), (t[qe] = null);
              }
            }),
          (Kf.prototype.unstable_scheduleHydration = function (e) {
            if (e) {
              var t = ze();
              e = { blockedOn: null, target: e, priority: t };
              for (
                var n = 0;
                n < If.length && 0 !== t && t < If[n].priority;
                n++
              );
              If.splice(n, 0, e), 0 === n && zf(e);
            }
          });
        var Xf = r.version;
        if ("19.2.4" !== Xf) throw Error(i(527, Xf, "19.2.4"));
        N.findDOMNode = function (e) {
          var t = e._reactInternals;
          if (void 0 === t) {
            if ("function" === typeof e.render) throw Error(i(188));
            throw ((e = Object.keys(e).join(",")), Error(i(268, e)));
          }
          return (
            (e = (function (e) {
              var t = e.alternate;
              if (!t) {
                if (null === (t = a(e))) throw Error(i(188));
                return t !== e ? null : e;
              }
              for (var n = e, u = t; ; ) {
                var r = n.return;
                if (null === r) break;
                var o = r.alternate;
                if (null === o) {
                  if (null !== (u = r.return)) {
                    n = u;
                    continue;
                  }
                  break;
                }
                if (r.child === o.child) {
                  for (o = r.child; o; ) {
                    if (o === n) return d(r), e;
                    if (o === u) return d(r), t;
                    o = o.sibling;
                  }
                  throw Error(i(188));
                }
                if (n.return !== u.return) (n = r), (u = o);
                else {
                  for (var l = !1, s = r.child; s; ) {
                    if (s === n) {
                      (l = !0), (n = r), (u = o);
                      break;
                    }
                    if (s === u) {
                      (l = !0), (u = r), (n = o);
                      break;
                    }
                    s = s.sibling;
                  }
                  if (!l) {
                    for (s = o.child; s; ) {
                      if (s === n) {
                        (l = !0), (n = o), (u = r);
                        break;
                      }
                      if (s === u) {
                        (l = !0), (u = o), (n = r);
                        break;
                      }
                      s = s.sibling;
                    }
                    if (!l) throw Error(i(189));
                  }
                }
                if (n.alternate !== u) throw Error(i(190));
              }
              if (3 !== n.tag) throw Error(i(188));
              return n.stateNode.current === n ? e : t;
            })(t)),
            (e = null === (e = null !== e ? f(e) : null) ? null : e.stateNode)
          );
        };
        var Yf = {
          bundleType: 0,
          version: "19.2.4",
          rendererPackageName: "react-dom",
          currentDispatcherRef: I,
          reconcilerVersion: "19.2.4",
        };
        if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
          var Jf = __REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (!Jf.isDisabled && Jf.supportsFiber)
            try {
              (ge = Jf.inject(Yf)), (ye = Jf);
            } catch (Zf) {}
        }
        (t.createRoot = function (e, t) {
          if (!l(e)) throw Error(i(299));
          var n = !1,
            u = "",
            r = Al,
            o = wl,
            a = kl;
          return (
            null !== t &&
              void 0 !== t &&
              (!0 === t.unstable_strictMode && (n = !0),
              void 0 !== t.identifierPrefix && (u = t.identifierPrefix),
              void 0 !== t.onUncaughtError && (r = t.onUncaughtError),
              void 0 !== t.onCaughtError && (o = t.onCaughtError),
              void 0 !== t.onRecoverableError && (a = t.onRecoverableError)),
            (t = pf(e, 1, !1, null, 0, n, u, null, r, o, a, $f)),
            (e[qe] = t.current),
            Zc(e),
            new Qf(t)
          );
        }),
          (t.hydrateRoot = function (e, t, n) {
            if (!l(e)) throw Error(i(299));
            var u = !1,
              r = "",
              o = Al,
              a = wl,
              s = kl,
              c = null;
            return (
              null !== n &&
                void 0 !== n &&
                (!0 === n.unstable_strictMode && (u = !0),
                void 0 !== n.identifierPrefix && (r = n.identifierPrefix),
                void 0 !== n.onUncaughtError && (o = n.onUncaughtError),
                void 0 !== n.onCaughtError && (a = n.onCaughtError),
                void 0 !== n.onRecoverableError && (s = n.onRecoverableError),
                void 0 !== n.formState && (c = n.formState)),
              ((t = pf(e, 1, !0, t, 0, u, r, c, o, a, s, $f)).context =
                hf(null)),
              (n = t.current),
              ((r = vo((u = Le((u = $s()))))).callback = null),
              Fo(n, r, u),
              (n = u),
              (t.current.lanes = n),
              Te(t, n),
              Nc(t),
              (e[qe] = t.current),
              Zc(e),
              new Kf(t)
            );
          }),
          (t.version = "19.2.4");
      },
      672(e, t, n) {
        var u = n(43);
        function r(e) {
          var t = "https://react.dev/errors/" + e;
          if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
              t += "&args[]=" + encodeURIComponent(arguments[n]);
          }
          return (
            "Minified React error #" +
            e +
            "; visit " +
            t +
            " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
          );
        }
        function o() {}
        var i = {
            d: {
              f: o,
              r: function () {
                throw Error(r(522));
              },
              D: o,
              C: o,
              L: o,
              m: o,
              X: o,
              S: o,
              M: o,
            },
            p: 0,
            findDOMNode: null,
          },
          l = Symbol.for("react.portal");
        var a =
          u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        function s(e, t) {
          return "font" === e
            ? ""
            : "string" === typeof t
            ? "use-credentials" === t
              ? t
              : ""
            : void 0;
        }
        (t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i),
          (t.createPortal = function (e, t) {
            var n =
              2 < arguments.length && void 0 !== arguments[2]
                ? arguments[2]
                : null;
            if (
              !t ||
              (1 !== t.nodeType && 9 !== t.nodeType && 11 !== t.nodeType)
            )
              throw Error(r(299));
            return (function (e, t, n) {
              var u =
                3 < arguments.length && void 0 !== arguments[3]
                  ? arguments[3]
                  : null;
              return {
                $$typeof: l,
                key: null == u ? null : "" + u,
                children: e,
                containerInfo: t,
                implementation: n,
              };
            })(e, t, null, n);
          }),
          (t.flushSync = function (e) {
            var t = a.T,
              n = i.p;
            try {
              if (((a.T = null), (i.p = 2), e)) return e();
            } finally {
              (a.T = t), (i.p = n), i.d.f();
            }
          }),
          (t.preconnect = function (e, t) {
            "string" === typeof e &&
              (t
                ? (t =
                    "string" === typeof (t = t.crossOrigin)
                      ? "use-credentials" === t
                        ? t
                        : ""
                      : void 0)
                : (t = null),
              i.d.C(e, t));
          }),
          (t.prefetchDNS = function (e) {
            "string" === typeof e && i.d.D(e);
          }),
          (t.preinit = function (e, t) {
            if ("string" === typeof e && t && "string" === typeof t.as) {
              var n = t.as,
                u = s(n, t.crossOrigin),
                r = "string" === typeof t.integrity ? t.integrity : void 0,
                o =
                  "string" === typeof t.fetchPriority
                    ? t.fetchPriority
                    : void 0;
              "style" === n
                ? i.d.S(
                    e,
                    "string" === typeof t.precedence ? t.precedence : void 0,
                    { crossOrigin: u, integrity: r, fetchPriority: o }
                  )
                : "script" === n &&
                  i.d.X(e, {
                    crossOrigin: u,
                    integrity: r,
                    fetchPriority: o,
                    nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                  });
            }
          }),
          (t.preinitModule = function (e, t) {
            if ("string" === typeof e)
              if ("object" === typeof t && null !== t) {
                if (null == t.as || "script" === t.as) {
                  var n = s(t.as, t.crossOrigin);
                  i.d.M(e, {
                    crossOrigin: n,
                    integrity:
                      "string" === typeof t.integrity ? t.integrity : void 0,
                    nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                  });
                }
              } else null == t && i.d.M(e);
          }),
          (t.preload = function (e, t) {
            if (
              "string" === typeof e &&
              "object" === typeof t &&
              null !== t &&
              "string" === typeof t.as
            ) {
              var n = t.as,
                u = s(n, t.crossOrigin);
              i.d.L(e, n, {
                crossOrigin: u,
                integrity:
                  "string" === typeof t.integrity ? t.integrity : void 0,
                nonce: "string" === typeof t.nonce ? t.nonce : void 0,
                type: "string" === typeof t.type ? t.type : void 0,
                fetchPriority:
                  "string" === typeof t.fetchPriority
                    ? t.fetchPriority
                    : void 0,
                referrerPolicy:
                  "string" === typeof t.referrerPolicy
                    ? t.referrerPolicy
                    : void 0,
                imageSrcSet:
                  "string" === typeof t.imageSrcSet ? t.imageSrcSet : void 0,
                imageSizes:
                  "string" === typeof t.imageSizes ? t.imageSizes : void 0,
                media: "string" === typeof t.media ? t.media : void 0,
              });
            }
          }),
          (t.preloadModule = function (e, t) {
            if ("string" === typeof e)
              if (t) {
                var n = s(t.as, t.crossOrigin);
                i.d.m(e, {
                  as:
                    "string" === typeof t.as && "script" !== t.as
                      ? t.as
                      : void 0,
                  crossOrigin: n,
                  integrity:
                    "string" === typeof t.integrity ? t.integrity : void 0,
                });
              } else i.d.m(e);
          }),
          (t.requestFormReset = function (e) {
            i.d.r(e);
          }),
          (t.unstable_batchedUpdates = function (e, t) {
            return e(t);
          }),
          (t.useFormState = function (e, t, n) {
            return a.H.useFormState(e, t, n);
          }),
          (t.useFormStatus = function () {
            return a.H.useHostTransitionStatus();
          }),
          (t.version = "19.2.4");
      },
      391(e, t, n) {
        !(function e() {
          if (
            "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
            "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
          )
            try {
              __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
            } catch (t) {
              console.error(t);
            }
        })(),
          (e.exports = n(4));
      },
      950(e, t, n) {
        !(function e() {
          if (
            "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ &&
            "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE
          )
            try {
              __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
            } catch (t) {
              console.error(t);
            }
        })(),
          (e.exports = n(672));
      },
      799(e, t) {
        var n = Symbol.for("react.transitional.element"),
          u = Symbol.for("react.fragment");
        function r(e, t, u) {
          var r = null;
          if (
            (void 0 !== u && (r = "" + u),
            void 0 !== t.key && (r = "" + t.key),
            "key" in t)
          )
            for (var o in ((u = {}), t)) "key" !== o && (u[o] = t[o]);
          else u = t;
          return (
            (t = u.ref),
            {
              $$typeof: n,
              type: e,
              key: r,
              ref: void 0 !== t ? t : null,
              props: u,
            }
          );
        }
        (t.Fragment = u), (t.jsx = r), (t.jsxs = r);
      },
      288(e, t) {
        var n = Symbol.for("react.transitional.element"),
          u = Symbol.for("react.portal"),
          r = Symbol.for("react.fragment"),
          o = Symbol.for("react.strict_mode"),
          i = Symbol.for("react.profiler"),
          l = Symbol.for("react.consumer"),
          a = Symbol.for("react.context"),
          s = Symbol.for("react.forward_ref"),
          c = Symbol.for("react.suspense"),
          d = Symbol.for("react.memo"),
          f = Symbol.for("react.lazy"),
          p = Symbol.for("react.activity"),
          h = Symbol.iterator;
        var D = {
            isMounted: function () {
              return !1;
            },
            enqueueForceUpdate: function () {},
            enqueueReplaceState: function () {},
            enqueueSetState: function () {},
          },
          m = Object.assign,
          g = {};
        function y(e, t, n) {
          (this.props = e),
            (this.context = t),
            (this.refs = g),
            (this.updater = n || D);
        }
        function v() {}
        function F(e, t, n) {
          (this.props = e),
            (this.context = t),
            (this.refs = g),
            (this.updater = n || D);
        }
        (y.prototype.isReactComponent = {}),
          (y.prototype.setState = function (e, t) {
            if ("object" !== typeof e && "function" !== typeof e && null != e)
              throw Error(
                "takes an object of state variables to update or a function which returns an object of state variables."
              );
            this.updater.enqueueSetState(this, e, t, "setState");
          }),
          (y.prototype.forceUpdate = function (e) {
            this.updater.enqueueForceUpdate(this, e, "forceUpdate");
          }),
          (v.prototype = y.prototype);
        var C = (F.prototype = new v());
        (C.constructor = F), m(C, y.prototype), (C.isPureReactComponent = !0);
        var E = Array.isArray;
        function b() {}
        var A = { H: null, A: null, T: null, S: null },
          w = Object.prototype.hasOwnProperty;
        function k(e, t, u) {
          var r = u.ref;
          return {
            $$typeof: n,
            type: e,
            key: t,
            ref: void 0 !== r ? r : null,
            props: u,
          };
        }
        function x(e) {
          return "object" === typeof e && null !== e && e.$$typeof === n;
        }
        var S = /\/+/g;
        function B(e, t) {
          return "object" === typeof e && null !== e && null != e.key
            ? (function (e) {
                var t = { "=": "=0", ":": "=2" };
                return (
                  "$" +
                  e.replace(/[=:]/g, function (e) {
                    return t[e];
                  })
                );
              })("" + e.key)
            : t.toString(36);
        }
        function _(e, t, r, o, i) {
          var l = typeof e;
          ("undefined" !== l && "boolean" !== l) || (e = null);
          var a,
            s,
            c = !1;
          if (null === e) c = !0;
          else
            switch (l) {
              case "bigint":
              case "string":
              case "number":
                c = !0;
                break;
              case "object":
                switch (e.$$typeof) {
                  case n:
                  case u:
                    c = !0;
                    break;
                  case f:
                    return _((c = e._init)(e._payload), t, r, o, i);
                }
            }
          if (c)
            return (
              (i = i(e)),
              (c = "" === o ? "." + B(e, 0) : o),
              E(i)
                ? ((r = ""),
                  null != c && (r = c.replace(S, "$&/") + "/"),
                  _(i, t, r, "", function (e) {
                    return e;
                  }))
                : null != i &&
                  (x(i) &&
                    ((a = i),
                    (s =
                      r +
                      (null == i.key || (e && e.key === i.key)
                        ? ""
                        : ("" + i.key).replace(S, "$&/") + "/") +
                      c),
                    (i = k(a.type, s, a.props))),
                  t.push(i)),
              1
            );
          c = 0;
          var d,
            p = "" === o ? "." : o + ":";
          if (E(e))
            for (var D = 0; D < e.length; D++)
              c += _((o = e[D]), t, r, (l = p + B(o, D)), i);
          else if (
            "function" ===
            typeof (D =
              null === (d = e) || "object" !== typeof d
                ? null
                : "function" === typeof (d = (h && d[h]) || d["@@iterator"])
                ? d
                : null)
          )
            for (e = D.call(e), D = 0; !(o = e.next()).done; )
              c += _((o = o.value), t, r, (l = p + B(o, D++)), i);
          else if ("object" === l) {
            if ("function" === typeof e.then)
              return _(
                (function (e) {
                  switch (e.status) {
                    case "fulfilled":
                      return e.value;
                    case "rejected":
                      throw e.reason;
                    default:
                      switch (
                        ("string" === typeof e.status
                          ? e.then(b, b)
                          : ((e.status = "pending"),
                            e.then(
                              function (t) {
                                "pending" === e.status &&
                                  ((e.status = "fulfilled"), (e.value = t));
                              },
                              function (t) {
                                "pending" === e.status &&
                                  ((e.status = "rejected"), (e.reason = t));
                              }
                            )),
                        e.status)
                      ) {
                        case "fulfilled":
                          return e.value;
                        case "rejected":
                          throw e.reason;
                      }
                  }
                  throw e;
                })(e),
                t,
                r,
                o,
                i
              );
            throw (
              ((t = String(e)),
              Error(
                "Objects are not valid as a React child (found: " +
                  ("[object Object]" === t
                    ? "object with keys {" + Object.keys(e).join(", ") + "}"
                    : t) +
                  "). If you meant to render a collection of children, use an array instead."
              ))
            );
          }
          return c;
        }
        function P(e, t, n) {
          if (null == e) return e;
          var u = [],
            r = 0;
          return (
            _(e, u, "", "", function (e) {
              return t.call(n, e, r++);
            }),
            u
          );
        }
        function T(e) {
          if (-1 === e._status) {
            var t = e._result;
            (t = t()).then(
              function (t) {
                (0 !== e._status && -1 !== e._status) ||
                  ((e._status = 1), (e._result = t));
              },
              function (t) {
                (0 !== e._status && -1 !== e._status) ||
                  ((e._status = 2), (e._result = t));
              }
            ),
              -1 === e._status && ((e._status = 0), (e._result = t));
          }
          if (1 === e._status) return e._result.default;
          throw e._result;
        }
        var O =
            "function" === typeof reportError
              ? reportError
              : function (e) {
                  if (
                    "object" === typeof window &&
                    "function" === typeof window.ErrorEvent
                  ) {
                    var t = new window.ErrorEvent("error", {
                      bubbles: !0,
                      cancelable: !0,
                      message:
                        "object" === typeof e &&
                        null !== e &&
                        "string" === typeof e.message
                          ? String(e.message)
                          : String(e),
                      error: e,
                    });
                    if (!window.dispatchEvent(t)) return;
                  } else if (
                    "object" === typeof process &&
                    "function" === typeof process.emit
                  )
                    return void process.emit("uncaughtException", e);
                  console.error(e);
                },
          I = {
            map: P,
            forEach: function (e, t, n) {
              P(
                e,
                function () {
                  t.apply(this, arguments);
                },
                n
              );
            },
            count: function (e) {
              var t = 0;
              return (
                P(e, function () {
                  t++;
                }),
                t
              );
            },
            toArray: function (e) {
              return (
                P(e, function (e) {
                  return e;
                }) || []
              );
            },
            only: function (e) {
              if (!x(e))
                throw Error(
                  "React.Children.only expected to receive a single React element child."
                );
              return e;
            },
          };
        (t.Activity = p),
          (t.Children = I),
          (t.Component = y),
          (t.Fragment = r),
          (t.Profiler = i),
          (t.PureComponent = F),
          (t.StrictMode = o),
          (t.Suspense = c),
          (t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE =
            A),
          (t.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function (e) {
              return A.H.useMemoCache(e);
            },
          }),
          (t.cache = function (e) {
            return function () {
              return e.apply(null, arguments);
            };
          }),
          (t.cacheSignal = function () {
            return null;
          }),
          (t.cloneElement = function (e, t, n) {
            if (null === e || void 0 === e)
              throw Error(
                "The argument must be a React element, but you passed " +
                  e +
                  "."
              );
            var u = m({}, e.props),
              r = e.key;
            if (null != t)
              for (o in (void 0 !== t.key && (r = "" + t.key), t))
                !w.call(t, o) ||
                  "key" === o ||
                  "__self" === o ||
                  "__source" === o ||
                  ("ref" === o && void 0 === t.ref) ||
                  (u[o] = t[o]);
            var o = arguments.length - 2;
            if (1 === o) u.children = n;
            else if (1 < o) {
              for (var i = Array(o), l = 0; l < o; l++) i[l] = arguments[l + 2];
              u.children = i;
            }
            return k(e.type, r, u);
          }),
          (t.createContext = function (e) {
            return (
              ((e = {
                $$typeof: a,
                _currentValue: e,
                _currentValue2: e,
                _threadCount: 0,
                Provider: null,
                Consumer: null,
              }).Provider = e),
              (e.Consumer = { $$typeof: l, _context: e }),
              e
            );
          }),
          (t.createElement = function (e, t, n) {
            var u,
              r = {},
              o = null;
            if (null != t)
              for (u in (void 0 !== t.key && (o = "" + t.key), t))
                w.call(t, u) &&
                  "key" !== u &&
                  "__self" !== u &&
                  "__source" !== u &&
                  (r[u] = t[u]);
            var i = arguments.length - 2;
            if (1 === i) r.children = n;
            else if (1 < i) {
              for (var l = Array(i), a = 0; a < i; a++) l[a] = arguments[a + 2];
              r.children = l;
            }
            if (e && e.defaultProps)
              for (u in (i = e.defaultProps)) void 0 === r[u] && (r[u] = i[u]);
            return k(e, o, r);
          }),
          (t.createRef = function () {
            return { current: null };
          }),
          (t.forwardRef = function (e) {
            return { $$typeof: s, render: e };
          }),
          (t.isValidElement = x),
          (t.lazy = function (e) {
            return {
              $$typeof: f,
              _payload: { _status: -1, _result: e },
              _init: T,
            };
          }),
          (t.memo = function (e, t) {
            return { $$typeof: d, type: e, compare: void 0 === t ? null : t };
          }),
          (t.startTransition = function (e) {
            var t = A.T,
              n = {};
            A.T = n;
            try {
              var u = e(),
                r = A.S;
              null !== r && r(n, u),
                "object" === typeof u &&
                  null !== u &&
                  "function" === typeof u.then &&
                  u.then(b, O);
            } catch (o) {
              O(o);
            } finally {
              null !== t && null !== n.types && (t.types = n.types), (A.T = t);
            }
          }),
          (t.unstable_useCacheRefresh = function () {
            return A.H.useCacheRefresh();
          }),
          (t.use = function (e) {
            return A.H.use(e);
          }),
          (t.useActionState = function (e, t, n) {
            return A.H.useActionState(e, t, n);
          }),
          (t.useCallback = function (e, t) {
            return A.H.useCallback(e, t);
          }),
          (t.useContext = function (e) {
            return A.H.useContext(e);
          }),
          (t.useDebugValue = function () {}),
          (t.useDeferredValue = function (e, t) {
            return A.H.useDeferredValue(e, t);
          }),
          (t.useEffect = function (e, t) {
            return A.H.useEffect(e, t);
          }),
          (t.useEffectEvent = function (e) {
            return A.H.useEffectEvent(e);
          }),
          (t.useId = function () {
            return A.H.useId();
          }),
          (t.useImperativeHandle = function (e, t, n) {
            return A.H.useImperativeHandle(e, t, n);
          }),
          (t.useInsertionEffect = function (e, t) {
            return A.H.useInsertionEffect(e, t);
          }),
          (t.useLayoutEffect = function (e, t) {
            return A.H.useLayoutEffect(e, t);
          }),
          (t.useMemo = function (e, t) {
            return A.H.useMemo(e, t);
          }),
          (t.useOptimistic = function (e, t) {
            return A.H.useOptimistic(e, t);
          }),
          (t.useReducer = function (e, t, n) {
            return A.H.useReducer(e, t, n);
          }),
          (t.useRef = function (e) {
            return A.H.useRef(e);
          }),
          (t.useState = function (e) {
            return A.H.useState(e);
          }),
          (t.useSyncExternalStore = function (e, t, n) {
            return A.H.useSyncExternalStore(e, t, n);
          }),
          (t.useTransition = function () {
            return A.H.useTransition();
          }),
          (t.version = "19.2.4");
      },
      43(e, t, n) {
        e.exports = n(288);
      },
      579(e, t, n) {
        e.exports = n(799);
      },
      896(e, t) {
        function n(e, t) {
          var n = e.length;
          e.push(t);
          e: for (; 0 < n; ) {
            var u = (n - 1) >>> 1,
              r = e[u];
            if (!(0 < o(r, t))) break e;
            (e[u] = t), (e[n] = r), (n = u);
          }
        }
        function u(e) {
          return 0 === e.length ? null : e[0];
        }
        function r(e) {
          if (0 === e.length) return null;
          var t = e[0],
            n = e.pop();
          if (n !== t) {
            e[0] = n;
            e: for (var u = 0, r = e.length, i = r >>> 1; u < i; ) {
              var l = 2 * (u + 1) - 1,
                a = e[l],
                s = l + 1,
                c = e[s];
              if (0 > o(a, n))
                s < r && 0 > o(c, a)
                  ? ((e[u] = c), (e[s] = n), (u = s))
                  : ((e[u] = a), (e[l] = n), (u = l));
              else {
                if (!(s < r && 0 > o(c, n))) break e;
                (e[u] = c), (e[s] = n), (u = s);
              }
            }
          }
          return t;
        }
        function o(e, t) {
          var n = e.sortIndex - t.sortIndex;
          return 0 !== n ? n : e.id - t.id;
        }
        if (
          ((t.unstable_now = void 0),
          "object" === typeof performance &&
            "function" === typeof performance.now)
        ) {
          var i = performance;
          t.unstable_now = function () {
            return i.now();
          };
        } else {
          var l = Date,
            a = l.now();
          t.unstable_now = function () {
            return l.now() - a;
          };
        }
        var s = [],
          c = [],
          d = 1,
          f = null,
          p = 3,
          h = !1,
          D = !1,
          m = !1,
          g = !1,
          y = "function" === typeof setTimeout ? setTimeout : null,
          v = "function" === typeof clearTimeout ? clearTimeout : null,
          F = "undefined" !== typeof setImmediate ? setImmediate : null;
        function C(e) {
          for (var t = u(c); null !== t; ) {
            if (null === t.callback) r(c);
            else {
              if (!(t.startTime <= e)) break;
              r(c), (t.sortIndex = t.expirationTime), n(s, t);
            }
            t = u(c);
          }
        }
        function E(e) {
          if (((m = !1), C(e), !D))
            if (null !== u(s)) (D = !0), A || ((A = !0), b());
            else {
              var t = u(c);
              null !== t && T(E, t.startTime - e);
            }
        }
        var b,
          A = !1,
          w = -1,
          k = 5,
          x = -1;
        function S() {
          return !!g || !(t.unstable_now() - x < k);
        }
        function B() {
          if (((g = !1), A)) {
            var e = t.unstable_now();
            x = e;
            var n = !0;
            try {
              e: {
                (D = !1), m && ((m = !1), v(w), (w = -1)), (h = !0);
                var o = p;
                try {
                  t: {
                    for (
                      C(e), f = u(s);
                      null !== f && !(f.expirationTime > e && S());

                    ) {
                      var i = f.callback;
                      if ("function" === typeof i) {
                        (f.callback = null), (p = f.priorityLevel);
                        var l = i(f.expirationTime <= e);
                        if (((e = t.unstable_now()), "function" === typeof l)) {
                          (f.callback = l), C(e), (n = !0);
                          break t;
                        }
                        f === u(s) && r(s), C(e);
                      } else r(s);
                      f = u(s);
                    }
                    if (null !== f) n = !0;
                    else {
                      var a = u(c);
                      null !== a && T(E, a.startTime - e), (n = !1);
                    }
                  }
                  break e;
                } finally {
                  (f = null), (p = o), (h = !1);
                }
                n = void 0;
              }
            } finally {
              n ? b() : (A = !1);
            }
          }
        }
        if ("function" === typeof F)
          b = function () {
            F(B);
          };
        else if ("undefined" !== typeof MessageChannel) {
          var _ = new MessageChannel(),
            P = _.port2;
          (_.port1.onmessage = B),
            (b = function () {
              P.postMessage(null);
            });
        } else
          b = function () {
            y(B, 0);
          };
        function T(e, n) {
          w = y(function () {
            e(t.unstable_now());
          }, n);
        }
        (t.unstable_IdlePriority = 5),
          (t.unstable_ImmediatePriority = 1),
          (t.unstable_LowPriority = 4),
          (t.unstable_NormalPriority = 3),
          (t.unstable_Profiling = null),
          (t.unstable_UserBlockingPriority = 2),
          (t.unstable_cancelCallback = function (e) {
            e.callback = null;
          }),
          (t.unstable_forceFrameRate = function (e) {
            0 > e || 125 < e
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (k = 0 < e ? Math.floor(1e3 / e) : 5);
          }),
          (t.unstable_getCurrentPriorityLevel = function () {
            return p;
          }),
          (t.unstable_next = function (e) {
            switch (p) {
              case 1:
              case 2:
              case 3:
                var t = 3;
                break;
              default:
                t = p;
            }
            var n = p;
            p = t;
            try {
              return e();
            } finally {
              p = n;
            }
          }),
          (t.unstable_requestPaint = function () {
            g = !0;
          }),
          (t.unstable_runWithPriority = function (e, t) {
            switch (e) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                e = 3;
            }
            var n = p;
            p = e;
            try {
              return t();
            } finally {
              p = n;
            }
          }),
          (t.unstable_scheduleCallback = function (e, r, o) {
            var i = t.unstable_now();
            switch (
              ("object" === typeof o && null !== o
                ? (o = "number" === typeof (o = o.delay) && 0 < o ? i + o : i)
                : (o = i),
              e)
            ) {
              case 1:
                var l = -1;
                break;
              case 2:
                l = 250;
                break;
              case 5:
                l = 1073741823;
                break;
              case 4:
                l = 1e4;
                break;
              default:
                l = 5e3;
            }
            return (
              (e = {
                id: d++,
                callback: r,
                priorityLevel: e,
                startTime: o,
                expirationTime: (l = o + l),
                sortIndex: -1,
              }),
              o > i
                ? ((e.sortIndex = o),
                  n(c, e),
                  null === u(s) &&
                    e === u(c) &&
                    (m ? (v(w), (w = -1)) : (m = !0), T(E, o - i)))
                : ((e.sortIndex = l),
                  n(s, e),
                  D || h || ((D = !0), A || ((A = !0), b()))),
              e
            );
          }),
          (t.unstable_shouldYield = S),
          (t.unstable_wrapCallback = function (e) {
            var t = p;
            return function () {
              var n = p;
              p = t;
              try {
                return e.apply(this, arguments);
              } finally {
                p = n;
              }
            };
          });
      },
      853(e, t, n) {
        e.exports = n(896);
      },
      294(e, t, n) {
        var u = (
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            }
          )(n(222)),
          r = n(146);
        function o(e, t) {
          var n = {};
          return e && "string" === typeof e
            ? ((0, u.default)(e, function (e, u) {
                e && u && (n[(0, r.camelCase)(e, t)] = u);
              }),
              n)
            : n;
        }
        (o.default = o), (e.exports = o);
      },
      146(e, t) {
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.camelCase = void 0);
        var n = /^--[a-zA-Z0-9_-]+$/,
          u = /-([a-z])/g,
          r = /^[^-]+$/,
          o = /^-(webkit|moz|ms|o|khtml)-/,
          i = /^-(ms)-/,
          l = function (e, t) {
            return t.toUpperCase();
          },
          a = function (e, t) {
            return "".concat(t, "-");
          };
        t.camelCase = function (e, t) {
          return (
            void 0 === t && (t = {}),
            (function (e) {
              return !e || r.test(e) || n.test(e);
            })(e)
              ? e
              : ((e = e.toLowerCase()),
                (e = t.reactCompat ? e.replace(i, a) : e.replace(o, a)).replace(
                  u,
                  l
                ))
          );
        };
      },
      222(e, t, n) {
        var u =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.default = function (e, t) {
            let n = null;
            if (!e || "string" !== typeof e) return n;
            const u = (0, r.default)(e),
              o = "function" === typeof t;
            return (
              u.forEach((e) => {
                if ("declaration" !== e.type) return;
                const { property: u, value: r } = e;
                o ? t(u, r, e) : r && ((n = n || {}), (n[u] = r));
              }),
              n
            );
          });
        const r = u(n(106));
      },
    },
    t = {};
  function n(u) {
    var r = t[u];
    if (void 0 !== r) return r.exports;
    var o = (t[u] = { exports: {} });
    return e[u].call(o.exports, o, o.exports, n), o.exports;
  }
  (n.d = (e, t) => {
    for (var u in t)
      n.o(t, u) &&
        !n.o(e, u) &&
        Object.defineProperty(e, u, { enumerable: !0, get: t[u] });
  }),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (n.r = (e) => {
      "undefined" !== typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 });
    }),
    (n.p = "/");
  var u = {};
  n.r(u),
    n.d(u, {
      boolean: () => S,
      booleanish: () => B,
      commaOrSpaceSeparated: () => I,
      commaSeparated: () => O,
      number: () => P,
      overloadedBoolean: () => _,
      spaceSeparated: () => T,
    });
  var r = {};
  n.r(r),
    n.d(r, {
      attentionMarkers: () => sn,
      contentInitial: () => nn,
      disable: () => cn,
      document: () => tn,
      flow: () => rn,
      flowInitial: () => un,
      insideSpan: () => an,
      string: () => on,
      text: () => ln,
    });
  var o = n(391);
  const i = n.p + "static/media/chef-claude.f63fca278a071220f8b2.png";
  var l = n(579);
  function a() {
    return (0, l.jsxs)("header", {
      children: [
        (0, l.jsx)("img", { src: i, width: "43px", height: "52px" }),
        (0, l.jsx)("p", { children: "Chef DeepSeek" }),
      ],
    });
  }
  var s = n(43);
  function c(e) {
    return (
      (c =
        "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
          ? function (e) {
              return typeof e;
            }
          : function (e) {
              return e &&
                "function" == typeof Symbol &&
                e.constructor === Symbol &&
                e !== Symbol.prototype
                ? "symbol"
                : typeof e;
            }),
      c(e)
    );
  }
  function d(e) {
    var t = (function (e, t) {
      if ("object" != c(e) || !e) return e;
      var n = e[Symbol.toPrimitive];
      if (void 0 !== n) {
        var u = n.call(e, t || "default");
        if ("object" != c(u)) return u;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return ("string" === t ? String : Number)(e);
    })(e, "string");
    return "symbol" == c(t) ? t : t + "";
  }
  function f(e, t, n) {
    return (
      (t = d(t)) in e
        ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (e[t] = n),
      e
    );
  }
  function p(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var u = Object.getOwnPropertySymbols(e);
      t &&
        (u = u.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        n.push.apply(n, u);
    }
    return n;
  }
  function h(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = null != arguments[t] ? arguments[t] : {};
      t % 2
        ? p(Object(n), !0).forEach(function (t) {
            f(e, t, n[t]);
          })
        : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : p(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
    }
    return e;
  }
  function D() {}
  function m() {}
  const g =
      /^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])(?:[\$0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDEFA-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uDB40[\uDD00-\uDDEF])*$/,
    y =
      /^(?:[\$A-Z_a-z\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u05D0-\u05EA\u05EF-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u0870-\u0887\u0889-\u088F\u08A0-\u08C9\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C5C\u0C5D\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDC-\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D04-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1711\u171F-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1878\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4C\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CE9-\u1CEC\u1CEE-\u1CF3\u1CF5\u1CF6\u1CFA\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309B-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA8FE\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD23\uDD4A-\uDD65\uDD6F-\uDD85\uDE80-\uDEA9\uDEB0\uDEB1\uDEC2-\uDEC7\uDF00-\uDF1C\uDF27\uDF30-\uDF45\uDF70-\uDF81\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC03-\uDC37\uDC71\uDC72\uDC75\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD44\uDD47\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE3F\uDE40\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7\uDFD1\uDFD3]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC5F-\uDC61\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDEB8\uDF00-\uDF1A\uDF40-\uDF46]|\uD806[\uDC00-\uDC2B\uDCA0-\uDCDF\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD2F\uDD3F\uDD41\uDDA0-\uDDA7\uDDAA-\uDDD0\uDDE1\uDDE3\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE89\uDE9D\uDEB0-\uDEF8\uDFC0-\uDFE0]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD89\uDD98\uDDB0-\uDDDB\uDEE0-\uDEF2\uDF02\uDF04-\uDF10\uDF12-\uDF33\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC41-\uDC46\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD1D]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE70-\uDEBE\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF50\uDF93-\uDF9F\uDFE0\uDFE1\uDFE3\uDFF2-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC30-\uDC6D\uDD00-\uDD2C\uDD37-\uDD3D\uDD4E\uDE90-\uDEAD\uDEC0-\uDEEB]|\uD839[\uDCD0-\uDCEB\uDDD0-\uDDED\uDDF0\uDEC0-\uDEDE\uDEE0-\uDEE2\uDEE4\uDEE5\uDEE7-\uDEED\uDEF0-\uDEF4\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43\uDD4B]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79])(?:[\$\x2D0-9A-Z_a-z\xAA\xB5\xB7\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0560-\u0588\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088F\u0897-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5C\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDC-\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u1371\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1ABF-\u1ADD\u1AE0-\u1AEB\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C8A\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u200C\u200D\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2118-\u211D\u2124\u2126\u2128\u212A-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099-\u309F\u30A1-\u30FF\u3105-\u312F\u3131-\u318E\u31A0-\u31BF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7DC\uA7F1-\uA827\uA82C\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF65-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDDC0-\uDDF3\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD40-\uDD59\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDD00-\uDD27\uDD30-\uDD39\uDD40-\uDD65\uDD69-\uDD6D\uDD6F-\uDD85\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEC2-\uDEC7\uDEFA-\uDF1C\uDF27\uDF30-\uDF50\uDF70-\uDF85\uDFB0-\uDFC4\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC66-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74\uDF80-\uDF89\uDF8B\uDF8E\uDF90-\uDFB5\uDFB7-\uDFC0\uDFC2\uDFC5\uDFC7-\uDFCA\uDFCC-\uDFD3\uDFE1\uDFE2]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDED0-\uDEE3\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF39\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCE9\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8\uDF60-\uDF67\uDFC0-\uDFE0\uDFF0-\uDFF9]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDDB0-\uDDDB\uDDE0-\uDDE9\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF5A\uDFB0]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD80E\uD80F\uD81C-\uD822\uD840-\uD868\uD86A-\uD86D\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD88C][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55\uDC60-\uDFFF]|\uD810[\uDC00-\uDFFA]|\uD811[\uDC00-\uDE46]|\uD818[\uDD00-\uDD39]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDD40-\uDD6C\uDD70-\uDD79\uDE40-\uDE7F\uDEA0-\uDEB8\uDEBB-\uDED3\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0-\uDFF6]|\uD823[\uDC00-\uDCD5\uDCFF-\uDD1E\uDD80-\uDDF2]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDCF0-\uDCF9\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDDD0-\uDDFA\uDEC0-\uDEDE\uDEE0-\uDEF5\uDEFE\uDEFF\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEAD\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0\uDFF0-\uDFFF]|\uD87B[\uDC00-\uDE5D]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD88D[\uDC00-\uDC79]|\uDB40[\uDD00-\uDDEF])*$/,
    v = {};
  function F(e, t) {
    return ((t || v).jsx ? y : g).test(e);
  }
  const C = /[ \t\n\f\r]/g;
  function E(e) {
    return "" === e.replace(C, "");
  }
  class b {
    constructor(e, t, n) {
      (this.normal = t), (this.property = e), n && (this.space = n);
    }
  }
  function A(e, t) {
    const n = {},
      u = {};
    for (const r of e) Object.assign(n, r.property), Object.assign(u, r.normal);
    return new b(n, u, t);
  }
  function w(e) {
    return e.toLowerCase();
  }
  (b.prototype.normal = {}),
    (b.prototype.property = {}),
    (b.prototype.space = void 0);
  class k {
    constructor(e, t) {
      (this.attribute = t), (this.property = e);
    }
  }
  (k.prototype.attribute = ""),
    (k.prototype.booleanish = !1),
    (k.prototype.boolean = !1),
    (k.prototype.commaOrSpaceSeparated = !1),
    (k.prototype.commaSeparated = !1),
    (k.prototype.defined = !1),
    (k.prototype.mustUseProperty = !1),
    (k.prototype.number = !1),
    (k.prototype.overloadedBoolean = !1),
    (k.prototype.property = ""),
    (k.prototype.spaceSeparated = !1),
    (k.prototype.space = void 0);
  let x = 0;
  const S = N(),
    B = N(),
    _ = N(),
    P = N(),
    T = N(),
    O = N(),
    I = N();
  function N() {
    return 2 ** ++x;
  }
  const L = Object.keys(u);
  class R extends k {
    constructor(e, t, n, r) {
      let o = -1;
      if ((super(e, t), z(this, "space", r), "number" === typeof n))
        for (; ++o < L.length; ) {
          const e = L[o];
          z(this, L[o], (n & u[e]) === u[e]);
        }
    }
  }
  function z(e, t, n) {
    n && (e[t] = n);
  }
  function M(e) {
    const t = {},
      n = {};
    for (const [u, r] of Object.entries(e.properties)) {
      const o = new R(u, e.transform(e.attributes || {}, u), r, e.space);
      e.mustUseProperty &&
        e.mustUseProperty.includes(u) &&
        (o.mustUseProperty = !0),
        (t[u] = o),
        (n[w(u)] = u),
        (n[w(o.attribute)] = u);
    }
    return new b(t, n, e.space);
  }
  R.prototype.defined = !0;
  const j = M({
    properties: {
      ariaActiveDescendant: null,
      ariaAtomic: B,
      ariaAutoComplete: null,
      ariaBusy: B,
      ariaChecked: B,
      ariaColCount: P,
      ariaColIndex: P,
      ariaColSpan: P,
      ariaControls: T,
      ariaCurrent: null,
      ariaDescribedBy: T,
      ariaDetails: null,
      ariaDisabled: B,
      ariaDropEffect: T,
      ariaErrorMessage: null,
      ariaExpanded: B,
      ariaFlowTo: T,
      ariaGrabbed: B,
      ariaHasPopup: null,
      ariaHidden: B,
      ariaInvalid: null,
      ariaKeyShortcuts: null,
      ariaLabel: null,
      ariaLabelledBy: T,
      ariaLevel: P,
      ariaLive: null,
      ariaModal: B,
      ariaMultiLine: B,
      ariaMultiSelectable: B,
      ariaOrientation: null,
      ariaOwns: T,
      ariaPlaceholder: null,
      ariaPosInSet: P,
      ariaPressed: B,
      ariaReadOnly: B,
      ariaRelevant: null,
      ariaRequired: B,
      ariaRoleDescription: T,
      ariaRowCount: P,
      ariaRowIndex: P,
      ariaRowSpan: P,
      ariaSelected: B,
      ariaSetSize: P,
      ariaSort: null,
      ariaValueMax: P,
      ariaValueMin: P,
      ariaValueNow: P,
      ariaValueText: null,
      role: null,
    },
    transform: (e, t) =>
      "role" === t ? t : "aria-" + t.slice(4).toLowerCase(),
  });
  function U(e, t) {
    return t in e ? e[t] : t;
  }
  function H(e, t) {
    return U(e, t.toLowerCase());
  }
  const q = M({
      attributes: {
        acceptcharset: "accept-charset",
        classname: "class",
        htmlfor: "for",
        httpequiv: "http-equiv",
      },
      mustUseProperty: ["checked", "multiple", "muted", "selected"],
      properties: {
        abbr: null,
        accept: O,
        acceptCharset: T,
        accessKey: T,
        action: null,
        allow: null,
        allowFullScreen: S,
        allowPaymentRequest: S,
        allowUserMedia: S,
        alt: null,
        as: null,
        async: S,
        autoCapitalize: null,
        autoComplete: T,
        autoFocus: S,
        autoPlay: S,
        blocking: T,
        capture: null,
        charSet: null,
        checked: S,
        cite: null,
        className: T,
        cols: P,
        colSpan: null,
        content: null,
        contentEditable: B,
        controls: S,
        controlsList: T,
        coords: P | O,
        crossOrigin: null,
        data: null,
        dateTime: null,
        decoding: null,
        default: S,
        defer: S,
        dir: null,
        dirName: null,
        disabled: S,
        download: _,
        draggable: B,
        encType: null,
        enterKeyHint: null,
        fetchPriority: null,
        form: null,
        formAction: null,
        formEncType: null,
        formMethod: null,
        formNoValidate: S,
        formTarget: null,
        headers: T,
        height: P,
        hidden: _,
        high: P,
        href: null,
        hrefLang: null,
        htmlFor: T,
        httpEquiv: T,
        id: null,
        imageSizes: null,
        imageSrcSet: null,
        inert: S,
        inputMode: null,
        integrity: null,
        is: null,
        isMap: S,
        itemId: null,
        itemProp: T,
        itemRef: T,
        itemScope: S,
        itemType: T,
        kind: null,
        label: null,
        lang: null,
        language: null,
        list: null,
        loading: null,
        loop: S,
        low: P,
        manifest: null,
        max: null,
        maxLength: P,
        media: null,
        method: null,
        min: null,
        minLength: P,
        multiple: S,
        muted: S,
        name: null,
        nonce: null,
        noModule: S,
        noValidate: S,
        onAbort: null,
        onAfterPrint: null,
        onAuxClick: null,
        onBeforeMatch: null,
        onBeforePrint: null,
        onBeforeToggle: null,
        onBeforeUnload: null,
        onBlur: null,
        onCancel: null,
        onCanPlay: null,
        onCanPlayThrough: null,
        onChange: null,
        onClick: null,
        onClose: null,
        onContextLost: null,
        onContextMenu: null,
        onContextRestored: null,
        onCopy: null,
        onCueChange: null,
        onCut: null,
        onDblClick: null,
        onDrag: null,
        onDragEnd: null,
        onDragEnter: null,
        onDragExit: null,
        onDragLeave: null,
        onDragOver: null,
        onDragStart: null,
        onDrop: null,
        onDurationChange: null,
        onEmptied: null,
        onEnded: null,
        onError: null,
        onFocus: null,
        onFormData: null,
        onHashChange: null,
        onInput: null,
        onInvalid: null,
        onKeyDown: null,
        onKeyPress: null,
        onKeyUp: null,
        onLanguageChange: null,
        onLoad: null,
        onLoadedData: null,
        onLoadedMetadata: null,
        onLoadEnd: null,
        onLoadStart: null,
        onMessage: null,
        onMessageError: null,
        onMouseDown: null,
        onMouseEnter: null,
        onMouseLeave: null,
        onMouseMove: null,
        onMouseOut: null,
        onMouseOver: null,
        onMouseUp: null,
        onOffline: null,
        onOnline: null,
        onPageHide: null,
        onPageShow: null,
        onPaste: null,
        onPause: null,
        onPlay: null,
        onPlaying: null,
        onPopState: null,
        onProgress: null,
        onRateChange: null,
        onRejectionHandled: null,
        onReset: null,
        onResize: null,
        onScroll: null,
        onScrollEnd: null,
        onSecurityPolicyViolation: null,
        onSeeked: null,
        onSeeking: null,
        onSelect: null,
        onSlotChange: null,
        onStalled: null,
        onStorage: null,
        onSubmit: null,
        onSuspend: null,
        onTimeUpdate: null,
        onToggle: null,
        onUnhandledRejection: null,
        onUnload: null,
        onVolumeChange: null,
        onWaiting: null,
        onWheel: null,
        open: S,
        optimum: P,
        pattern: null,
        ping: T,
        placeholder: null,
        playsInline: S,
        popover: null,
        popoverTarget: null,
        popoverTargetAction: null,
        poster: null,
        preload: null,
        readOnly: S,
        referrerPolicy: null,
        rel: T,
        required: S,
        reversed: S,
        rows: P,
        rowSpan: P,
        sandbox: T,
        scope: null,
        scoped: S,
        seamless: S,
        selected: S,
        shadowRootClonable: S,
        shadowRootDelegatesFocus: S,
        shadowRootMode: null,
        shape: null,
        size: P,
        sizes: null,
        slot: null,
        span: P,
        spellCheck: B,
        src: null,
        srcDoc: null,
        srcLang: null,
        srcSet: null,
        start: P,
        step: null,
        style: null,
        tabIndex: P,
        target: null,
        title: null,
        translate: null,
        type: null,
        typeMustMatch: S,
        useMap: null,
        value: B,
        width: P,
        wrap: null,
        writingSuggestions: null,
        align: null,
        aLink: null,
        archive: T,
        axis: null,
        background: null,
        bgColor: null,
        border: P,
        borderColor: null,
        bottomMargin: P,
        cellPadding: null,
        cellSpacing: null,
        char: null,
        charOff: null,
        classId: null,
        clear: null,
        code: null,
        codeBase: null,
        codeType: null,
        color: null,
        compact: S,
        declare: S,
        event: null,
        face: null,
        frame: null,
        frameBorder: null,
        hSpace: P,
        leftMargin: P,
        link: null,
        longDesc: null,
        lowSrc: null,
        marginHeight: P,
        marginWidth: P,
        noResize: S,
        noHref: S,
        noShade: S,
        noWrap: S,
        object: null,
        profile: null,
        prompt: null,
        rev: null,
        rightMargin: P,
        rules: null,
        scheme: null,
        scrolling: B,
        standby: null,
        summary: null,
        text: null,
        topMargin: P,
        valueType: null,
        version: null,
        vAlign: null,
        vLink: null,
        vSpace: P,
        allowTransparency: null,
        autoCorrect: null,
        autoSave: null,
        disablePictureInPicture: S,
        disableRemotePlayback: S,
        prefix: null,
        property: null,
        results: P,
        security: null,
        unselectable: null,
      },
      space: "html",
      transform: H,
    }),
    V = M({
      attributes: {
        accentHeight: "accent-height",
        alignmentBaseline: "alignment-baseline",
        arabicForm: "arabic-form",
        baselineShift: "baseline-shift",
        capHeight: "cap-height",
        className: "class",
        clipPath: "clip-path",
        clipRule: "clip-rule",
        colorInterpolation: "color-interpolation",
        colorInterpolationFilters: "color-interpolation-filters",
        colorProfile: "color-profile",
        colorRendering: "color-rendering",
        crossOrigin: "crossorigin",
        dataType: "datatype",
        dominantBaseline: "dominant-baseline",
        enableBackground: "enable-background",
        fillOpacity: "fill-opacity",
        fillRule: "fill-rule",
        floodColor: "flood-color",
        floodOpacity: "flood-opacity",
        fontFamily: "font-family",
        fontSize: "font-size",
        fontSizeAdjust: "font-size-adjust",
        fontStretch: "font-stretch",
        fontStyle: "font-style",
        fontVariant: "font-variant",
        fontWeight: "font-weight",
        glyphName: "glyph-name",
        glyphOrientationHorizontal: "glyph-orientation-horizontal",
        glyphOrientationVertical: "glyph-orientation-vertical",
        hrefLang: "hreflang",
        horizAdvX: "horiz-adv-x",
        horizOriginX: "horiz-origin-x",
        horizOriginY: "horiz-origin-y",
        imageRendering: "image-rendering",
        letterSpacing: "letter-spacing",
        lightingColor: "lighting-color",
        markerEnd: "marker-end",
        markerMid: "marker-mid",
        markerStart: "marker-start",
        navDown: "nav-down",
        navDownLeft: "nav-down-left",
        navDownRight: "nav-down-right",
        navLeft: "nav-left",
        navNext: "nav-next",
        navPrev: "nav-prev",
        navRight: "nav-right",
        navUp: "nav-up",
        navUpLeft: "nav-up-left",
        navUpRight: "nav-up-right",
        onAbort: "onabort",
        onActivate: "onactivate",
        onAfterPrint: "onafterprint",
        onBeforePrint: "onbeforeprint",
        onBegin: "onbegin",
        onCancel: "oncancel",
        onCanPlay: "oncanplay",
        onCanPlayThrough: "oncanplaythrough",
        onChange: "onchange",
        onClick: "onclick",
        onClose: "onclose",
        onCopy: "oncopy",
        onCueChange: "oncuechange",
        onCut: "oncut",
        onDblClick: "ondblclick",
        onDrag: "ondrag",
        onDragEnd: "ondragend",
        onDragEnter: "ondragenter",
        onDragExit: "ondragexit",
        onDragLeave: "ondragleave",
        onDragOver: "ondragover",
        onDragStart: "ondragstart",
        onDrop: "ondrop",
        onDurationChange: "ondurationchange",
        onEmptied: "onemptied",
        onEnd: "onend",
        onEnded: "onended",
        onError: "onerror",
        onFocus: "onfocus",
        onFocusIn: "onfocusin",
        onFocusOut: "onfocusout",
        onHashChange: "onhashchange",
        onInput: "oninput",
        onInvalid: "oninvalid",
        onKeyDown: "onkeydown",
        onKeyPress: "onkeypress",
        onKeyUp: "onkeyup",
        onLoad: "onload",
        onLoadedData: "onloadeddata",
        onLoadedMetadata: "onloadedmetadata",
        onLoadStart: "onloadstart",
        onMessage: "onmessage",
        onMouseDown: "onmousedown",
        onMouseEnter: "onmouseenter",
        onMouseLeave: "onmouseleave",
        onMouseMove: "onmousemove",
        onMouseOut: "onmouseout",
        onMouseOver: "onmouseover",
        onMouseUp: "onmouseup",
        onMouseWheel: "onmousewheel",
        onOffline: "onoffline",
        onOnline: "ononline",
        onPageHide: "onpagehide",
        onPageShow: "onpageshow",
        onPaste: "onpaste",
        onPause: "onpause",
        onPlay: "onplay",
        onPlaying: "onplaying",
        onPopState: "onpopstate",
        onProgress: "onprogress",
        onRateChange: "onratechange",
        onRepeat: "onrepeat",
        onReset: "onreset",
        onResize: "onresize",
        onScroll: "onscroll",
        onSeeked: "onseeked",
        onSeeking: "onseeking",
        onSelect: "onselect",
        onShow: "onshow",
        onStalled: "onstalled",
        onStorage: "onstorage",
        onSubmit: "onsubmit",
        onSuspend: "onsuspend",
        onTimeUpdate: "ontimeupdate",
        onToggle: "ontoggle",
        onUnload: "onunload",
        onVolumeChange: "onvolumechange",
        onWaiting: "onwaiting",
        onZoom: "onzoom",
        overlinePosition: "overline-position",
        overlineThickness: "overline-thickness",
        paintOrder: "paint-order",
        panose1: "panose-1",
        pointerEvents: "pointer-events",
        referrerPolicy: "referrerpolicy",
        renderingIntent: "rendering-intent",
        shapeRendering: "shape-rendering",
        stopColor: "stop-color",
        stopOpacity: "stop-opacity",
        strikethroughPosition: "strikethrough-position",
        strikethroughThickness: "strikethrough-thickness",
        strokeDashArray: "stroke-dasharray",
        strokeDashOffset: "stroke-dashoffset",
        strokeLineCap: "stroke-linecap",
        strokeLineJoin: "stroke-linejoin",
        strokeMiterLimit: "stroke-miterlimit",
        strokeOpacity: "stroke-opacity",
        strokeWidth: "stroke-width",
        tabIndex: "tabindex",
        textAnchor: "text-anchor",
        textDecoration: "text-decoration",
        textRendering: "text-rendering",
        transformOrigin: "transform-origin",
        typeOf: "typeof",
        underlinePosition: "underline-position",
        underlineThickness: "underline-thickness",
        unicodeBidi: "unicode-bidi",
        unicodeRange: "unicode-range",
        unitsPerEm: "units-per-em",
        vAlphabetic: "v-alphabetic",
        vHanging: "v-hanging",
        vIdeographic: "v-ideographic",
        vMathematical: "v-mathematical",
        vectorEffect: "vector-effect",
        vertAdvY: "vert-adv-y",
        vertOriginX: "vert-origin-x",
        vertOriginY: "vert-origin-y",
        wordSpacing: "word-spacing",
        writingMode: "writing-mode",
        xHeight: "x-height",
        playbackOrder: "playbackorder",
        timelineBegin: "timelinebegin",
      },
      properties: {
        about: I,
        accentHeight: P,
        accumulate: null,
        additive: null,
        alignmentBaseline: null,
        alphabetic: P,
        amplitude: P,
        arabicForm: null,
        ascent: P,
        attributeName: null,
        attributeType: null,
        azimuth: P,
        bandwidth: null,
        baselineShift: null,
        baseFrequency: null,
        baseProfile: null,
        bbox: null,
        begin: null,
        bias: P,
        by: null,
        calcMode: null,
        capHeight: P,
        className: T,
        clip: null,
        clipPath: null,
        clipPathUnits: null,
        clipRule: null,
        color: null,
        colorInterpolation: null,
        colorInterpolationFilters: null,
        colorProfile: null,
        colorRendering: null,
        content: null,
        contentScriptType: null,
        contentStyleType: null,
        crossOrigin: null,
        cursor: null,
        cx: null,
        cy: null,
        d: null,
        dataType: null,
        defaultAction: null,
        descent: P,
        diffuseConstant: P,
        direction: null,
        display: null,
        dur: null,
        divisor: P,
        dominantBaseline: null,
        download: S,
        dx: null,
        dy: null,
        edgeMode: null,
        editable: null,
        elevation: P,
        enableBackground: null,
        end: null,
        event: null,
        exponent: P,
        externalResourcesRequired: null,
        fill: null,
        fillOpacity: P,
        fillRule: null,
        filter: null,
        filterRes: null,
        filterUnits: null,
        floodColor: null,
        floodOpacity: null,
        focusable: null,
        focusHighlight: null,
        fontFamily: null,
        fontSize: null,
        fontSizeAdjust: null,
        fontStretch: null,
        fontStyle: null,
        fontVariant: null,
        fontWeight: null,
        format: null,
        fr: null,
        from: null,
        fx: null,
        fy: null,
        g1: O,
        g2: O,
        glyphName: O,
        glyphOrientationHorizontal: null,
        glyphOrientationVertical: null,
        glyphRef: null,
        gradientTransform: null,
        gradientUnits: null,
        handler: null,
        hanging: P,
        hatchContentUnits: null,
        hatchUnits: null,
        height: null,
        href: null,
        hrefLang: null,
        horizAdvX: P,
        horizOriginX: P,
        horizOriginY: P,
        id: null,
        ideographic: P,
        imageRendering: null,
        initialVisibility: null,
        in: null,
        in2: null,
        intercept: P,
        k: P,
        k1: P,
        k2: P,
        k3: P,
        k4: P,
        kernelMatrix: I,
        kernelUnitLength: null,
        keyPoints: null,
        keySplines: null,
        keyTimes: null,
        kerning: null,
        lang: null,
        lengthAdjust: null,
        letterSpacing: null,
        lightingColor: null,
        limitingConeAngle: P,
        local: null,
        markerEnd: null,
        markerMid: null,
        markerStart: null,
        markerHeight: null,
        markerUnits: null,
        markerWidth: null,
        mask: null,
        maskContentUnits: null,
        maskUnits: null,
        mathematical: null,
        max: null,
        media: null,
        mediaCharacterEncoding: null,
        mediaContentEncodings: null,
        mediaSize: P,
        mediaTime: null,
        method: null,
        min: null,
        mode: null,
        name: null,
        navDown: null,
        navDownLeft: null,
        navDownRight: null,
        navLeft: null,
        navNext: null,
        navPrev: null,
        navRight: null,
        navUp: null,
        navUpLeft: null,
        navUpRight: null,
        numOctaves: null,
        observer: null,
        offset: null,
        onAbort: null,
        onActivate: null,
        onAfterPrint: null,
        onBeforePrint: null,
        onBegin: null,
        onCancel: null,
        onCanPlay: null,
        onCanPlayThrough: null,
        onChange: null,
        onClick: null,
        onClose: null,
        onCopy: null,
        onCueChange: null,
        onCut: null,
        onDblClick: null,
        onDrag: null,
        onDragEnd: null,
        onDragEnter: null,
        onDragExit: null,
        onDragLeave: null,
        onDragOver: null,
        onDragStart: null,
        onDrop: null,
        onDurationChange: null,
        onEmptied: null,
        onEnd: null,
        onEnded: null,
        onError: null,
        onFocus: null,
        onFocusIn: null,
        onFocusOut: null,
        onHashChange: null,
        onInput: null,
        onInvalid: null,
        onKeyDown: null,
        onKeyPress: null,
        onKeyUp: null,
        onLoad: null,
        onLoadedData: null,
        onLoadedMetadata: null,
        onLoadStart: null,
        onMessage: null,
        onMouseDown: null,
        onMouseEnter: null,
        onMouseLeave: null,
        onMouseMove: null,
        onMouseOut: null,
        onMouseOver: null,
        onMouseUp: null,
        onMouseWheel: null,
        onOffline: null,
        onOnline: null,
        onPageHide: null,
        onPageShow: null,
        onPaste: null,
        onPause: null,
        onPlay: null,
        onPlaying: null,
        onPopState: null,
        onProgress: null,
        onRateChange: null,
        onRepeat: null,
        onReset: null,
        onResize: null,
        onScroll: null,
        onSeeked: null,
        onSeeking: null,
        onSelect: null,
        onShow: null,
        onStalled: null,
        onStorage: null,
        onSubmit: null,
        onSuspend: null,
        onTimeUpdate: null,
        onToggle: null,
        onUnload: null,
        onVolumeChange: null,
        onWaiting: null,
        onZoom: null,
        opacity: null,
        operator: null,
        order: null,
        orient: null,
        orientation: null,
        origin: null,
        overflow: null,
        overlay: null,
        overlinePosition: P,
        overlineThickness: P,
        paintOrder: null,
        panose1: null,
        path: null,
        pathLength: P,
        patternContentUnits: null,
        patternTransform: null,
        patternUnits: null,
        phase: null,
        ping: T,
        pitch: null,
        playbackOrder: null,
        pointerEvents: null,
        points: null,
        pointsAtX: P,
        pointsAtY: P,
        pointsAtZ: P,
        preserveAlpha: null,
        preserveAspectRatio: null,
        primitiveUnits: null,
        propagate: null,
        property: I,
        r: null,
        radius: null,
        referrerPolicy: null,
        refX: null,
        refY: null,
        rel: I,
        rev: I,
        renderingIntent: null,
        repeatCount: null,
        repeatDur: null,
        requiredExtensions: I,
        requiredFeatures: I,
        requiredFonts: I,
        requiredFormats: I,
        resource: null,
        restart: null,
        result: null,
        rotate: null,
        rx: null,
        ry: null,
        scale: null,
        seed: null,
        shapeRendering: null,
        side: null,
        slope: null,
        snapshotTime: null,
        specularConstant: P,
        specularExponent: P,
        spreadMethod: null,
        spacing: null,
        startOffset: null,
        stdDeviation: null,
        stemh: null,
        stemv: null,
        stitchTiles: null,
        stopColor: null,
        stopOpacity: null,
        strikethroughPosition: P,
        strikethroughThickness: P,
        string: null,
        stroke: null,
        strokeDashArray: I,
        strokeDashOffset: null,
        strokeLineCap: null,
        strokeLineJoin: null,
        strokeMiterLimit: P,
        strokeOpacity: P,
        strokeWidth: null,
        style: null,
        surfaceScale: P,
        syncBehavior: null,
        syncBehaviorDefault: null,
        syncMaster: null,
        syncTolerance: null,
        syncToleranceDefault: null,
        systemLanguage: I,
        tabIndex: P,
        tableValues: null,
        target: null,
        targetX: P,
        targetY: P,
        textAnchor: null,
        textDecoration: null,
        textRendering: null,
        textLength: null,
        timelineBegin: null,
        title: null,
        transformBehavior: null,
        type: null,
        typeOf: I,
        to: null,
        transform: null,
        transformOrigin: null,
        u1: null,
        u2: null,
        underlinePosition: P,
        underlineThickness: P,
        unicode: null,
        unicodeBidi: null,
        unicodeRange: null,
        unitsPerEm: P,
        values: null,
        vAlphabetic: P,
        vMathematical: P,
        vectorEffect: null,
        vHanging: P,
        vIdeographic: P,
        version: null,
        vertAdvY: P,
        vertOriginX: P,
        vertOriginY: P,
        viewBox: null,
        viewTarget: null,
        visibility: null,
        width: null,
        widths: null,
        wordSpacing: null,
        writingMode: null,
        x: null,
        x1: null,
        x2: null,
        xChannelSelector: null,
        xHeight: P,
        y: null,
        y1: null,
        y2: null,
        yChannelSelector: null,
        z: null,
        zoomAndPan: null,
      },
      space: "svg",
      transform: U,
    }),
    W = M({
      properties: {
        xLinkActuate: null,
        xLinkArcRole: null,
        xLinkHref: null,
        xLinkRole: null,
        xLinkShow: null,
        xLinkTitle: null,
        xLinkType: null,
      },
      space: "xlink",
      transform: (e, t) => "xlink:" + t.slice(5).toLowerCase(),
    }),
    $ = M({
      attributes: { xmlnsxlink: "xmlns:xlink" },
      properties: { xmlnsXLink: null, xmlns: null },
      space: "xmlns",
      transform: H,
    }),
    Q = M({
      properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
      space: "xml",
      transform: (e, t) => "xml:" + t.slice(3).toLowerCase(),
    }),
    K = A([j, q, W, $, Q], "html"),
    X = A([j, V, W, $, Q], "svg"),
    Y = /[A-Z]/g,
    J = /-[a-z]/g,
    G = /^data[-\w.:]+$/i;
  function Z(e) {
    return "-" + e.toLowerCase();
  }
  function ee(e) {
    return e.charAt(1).toUpperCase();
  }
  const te = {
    classId: "classID",
    dataType: "datatype",
    itemId: "itemID",
    strokeDashArray: "strokeDasharray",
    strokeDashOffset: "strokeDashoffset",
    strokeLineCap: "strokeLinecap",
    strokeLineJoin: "strokeLinejoin",
    strokeMiterLimit: "strokeMiterlimit",
    typeOf: "typeof",
    xLinkActuate: "xlinkActuate",
    xLinkArcRole: "xlinkArcrole",
    xLinkHref: "xlinkHref",
    xLinkRole: "xlinkRole",
    xLinkShow: "xlinkShow",
    xLinkTitle: "xlinkTitle",
    xLinkType: "xlinkType",
    xmlnsXLink: "xmlnsXlink",
  };
  var ne = n(294);
  const ue = oe("end"),
    re = oe("start");
  function oe(e) {
    return function (t) {
      const n = (t && t.position && t.position[e]) || {};
      if (
        "number" === typeof n.line &&
        n.line > 0 &&
        "number" === typeof n.column &&
        n.column > 0
      )
        return {
          line: n.line,
          column: n.column,
          offset:
            "number" === typeof n.offset && n.offset > -1 ? n.offset : void 0,
        };
    };
  }
  function ie(e) {
    return e && "object" === typeof e
      ? "position" in e || "type" in e
        ? ae(e.position)
        : "start" in e || "end" in e
        ? ae(e)
        : "line" in e || "column" in e
        ? le(e)
        : ""
      : "";
  }
  function le(e) {
    return se(e && e.line) + ":" + se(e && e.column);
  }
  function ae(e) {
    return le(e && e.start) + "-" + le(e && e.end);
  }
  function se(e) {
    return e && "number" === typeof e ? e : 1;
  }
  class ce extends Error {
    constructor(e, t, n) {
      super(), "string" === typeof t && ((n = t), (t = void 0));
      let u = "",
        r = {},
        o = !1;
      if (
        (t &&
          (r =
            ("line" in t && "column" in t) || ("start" in t && "end" in t)
              ? { place: t }
              : "type" in t
              ? { ancestors: [t], place: t.position }
              : h({}, t)),
        "string" === typeof e
          ? (u = e)
          : !r.cause && e && ((o = !0), (u = e.message), (r.cause = e)),
        !r.ruleId && !r.source && "string" === typeof n)
      ) {
        const e = n.indexOf(":");
        -1 === e
          ? (r.ruleId = n)
          : ((r.source = n.slice(0, e)), (r.ruleId = n.slice(e + 1)));
      }
      if (!r.place && r.ancestors && r.ancestors) {
        const e = r.ancestors[r.ancestors.length - 1];
        e && (r.place = e.position);
      }
      const i = r.place && "start" in r.place ? r.place.start : r.place;
      (this.ancestors = r.ancestors || void 0),
        (this.cause = r.cause || void 0),
        (this.column = i ? i.column : void 0),
        (this.fatal = void 0),
        (this.file = ""),
        (this.message = u),
        (this.line = i ? i.line : void 0),
        (this.name = ie(r.place) || "1:1"),
        (this.place = r.place || void 0),
        (this.reason = this.message),
        (this.ruleId = r.ruleId || void 0),
        (this.source = r.source || void 0),
        (this.stack =
          o && r.cause && "string" === typeof r.cause.stack
            ? r.cause.stack
            : ""),
        (this.actual = void 0),
        (this.expected = void 0),
        (this.note = void 0),
        (this.url = void 0);
    }
  }
  (ce.prototype.file = ""),
    (ce.prototype.name = ""),
    (ce.prototype.reason = ""),
    (ce.prototype.message = ""),
    (ce.prototype.stack = ""),
    (ce.prototype.column = void 0),
    (ce.prototype.line = void 0),
    (ce.prototype.ancestors = void 0),
    (ce.prototype.cause = void 0),
    (ce.prototype.fatal = void 0),
    (ce.prototype.place = void 0),
    (ce.prototype.ruleId = void 0),
    (ce.prototype.source = void 0);
  const de = {}.hasOwnProperty,
    fe = new Map(),
    pe = /[A-Z]/g,
    he = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
    De = new Set(["td", "th"]),
    me = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
  function ge(e, t) {
    if (!t || void 0 === t.Fragment)
      throw new TypeError("Expected `Fragment` in options");
    const n = t.filePath || void 0;
    let u;
    if (t.development) {
      if ("function" !== typeof t.jsxDEV)
        throw new TypeError(
          "Expected `jsxDEV` in options when `development: true`"
        );
      u = (function (e, t) {
        return n;
        function n(n, u, r, o) {
          const i = Array.isArray(r.children),
            l = re(n);
          return t(
            u,
            r,
            o,
            i,
            {
              columnNumber: l ? l.column - 1 : void 0,
              fileName: e,
              lineNumber: l ? l.line : void 0,
            },
            void 0
          );
        }
      })(n, t.jsxDEV);
    } else {
      if ("function" !== typeof t.jsx)
        throw new TypeError("Expected `jsx` in production options");
      if ("function" !== typeof t.jsxs)
        throw new TypeError("Expected `jsxs` in production options");
      u = (function (e, t, n) {
        return u;
        function u(e, u, r, o) {
          const i = Array.isArray(r.children) ? n : t;
          return o ? i(u, r, o) : i(u, r);
        }
      })(0, t.jsx, t.jsxs);
    }
    const r = {
        Fragment: t.Fragment,
        ancestors: [],
        components: t.components || {},
        create: u,
        elementAttributeNameCase: t.elementAttributeNameCase || "react",
        evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
        filePath: n,
        ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
        passKeys: !1 !== t.passKeys,
        passNode: t.passNode || !1,
        schema: "svg" === t.space ? X : K,
        stylePropertyNameCase: t.stylePropertyNameCase || "dom",
        tableCellAlignToStyle: !1 !== t.tableCellAlignToStyle,
      },
      o = ye(r, e, void 0);
    return o && "string" !== typeof o
      ? o
      : r.create(e, r.Fragment, { children: o || void 0 }, void 0);
  }
  function ye(e, t, n) {
    return "element" === t.type
      ? (function (e, t, n) {
          const u = e.schema;
          let r = u;
          "svg" === t.tagName.toLowerCase() &&
            "html" === u.space &&
            ((r = X), (e.schema = r));
          e.ancestors.push(t);
          const o = be(e, t.tagName, !1),
            i = (function (e, t) {
              const n = {};
              let u, r;
              for (r in t.properties)
                if ("children" !== r && de.call(t.properties, r)) {
                  const o = Ee(e, r, t.properties[r]);
                  if (o) {
                    const [r, i] = o;
                    e.tableCellAlignToStyle &&
                    "align" === r &&
                    "string" === typeof i &&
                    De.has(t.tagName)
                      ? (u = i)
                      : (n[r] = i);
                  }
                }
              if (u) {
                (n.style || (n.style = {}))[
                  "css" === e.stylePropertyNameCase ? "text-align" : "textAlign"
                ] = u;
              }
              return n;
            })(e, t);
          let l = Ce(e, t);
          he.has(t.tagName) &&
            (l = l.filter(function (e) {
              return (
                "string" !== typeof e ||
                !("object" === typeof (t = e)
                  ? "text" === t.type && E(t.value)
                  : E(t))
              );
              var t;
            }));
          return (
            ve(e, i, o, t),
            Fe(i, l),
            e.ancestors.pop(),
            (e.schema = u),
            e.create(t, o, i, n)
          );
        })(e, t, n)
      : "mdxFlowExpression" === t.type || "mdxTextExpression" === t.type
      ? (function (e, t) {
          if (t.data && t.data.estree && e.evaluater) {
            const n = t.data.estree.body[0];
            return n.type, e.evaluater.evaluateExpression(n.expression);
          }
          Ae(e, t.position);
        })(e, t)
      : "mdxJsxFlowElement" === t.type || "mdxJsxTextElement" === t.type
      ? (function (e, t, n) {
          const u = e.schema;
          let r = u;
          "svg" === t.name && "html" === u.space && ((r = X), (e.schema = r));
          e.ancestors.push(t);
          const o = null === t.name ? e.Fragment : be(e, t.name, !0),
            i = (function (e, t) {
              const n = {};
              for (const u of t.attributes)
                if ("mdxJsxExpressionAttribute" === u.type)
                  if (u.data && u.data.estree && e.evaluater) {
                    const t = u.data.estree.body[0];
                    D(t.type);
                    const r = t.expression;
                    D(r.type);
                    const o = r.properties[0];
                    D(o.type),
                      Object.assign(
                        n,
                        e.evaluater.evaluateExpression(o.argument)
                      );
                  } else Ae(e, t.position);
                else {
                  const r = u.name;
                  let o;
                  if (u.value && "object" === typeof u.value)
                    if (u.value.data && u.value.data.estree && e.evaluater) {
                      const t = u.value.data.estree.body[0];
                      D(t.type),
                        (o = e.evaluater.evaluateExpression(t.expression));
                    } else Ae(e, t.position);
                  else o = null === u.value || u.value;
                  n[r] = o;
                }
              return n;
            })(e, t),
            l = Ce(e, t);
          return (
            ve(e, i, o, t),
            Fe(i, l),
            e.ancestors.pop(),
            (e.schema = u),
            e.create(t, o, i, n)
          );
        })(e, t, n)
      : "mdxjsEsm" === t.type
      ? (function (e, t) {
          if (t.data && t.data.estree && e.evaluater)
            return e.evaluater.evaluateProgram(t.data.estree);
          Ae(e, t.position);
        })(e, t)
      : "root" === t.type
      ? (function (e, t, n) {
          const u = {};
          return Fe(u, Ce(e, t)), e.create(t, e.Fragment, u, n);
        })(e, t, n)
      : "text" === t.type
      ? (function (e, t) {
          return t.value;
        })(0, t)
      : void 0;
  }
  function ve(e, t, n, u) {
    "string" !== typeof n && n !== e.Fragment && e.passNode && (t.node = u);
  }
  function Fe(e, t) {
    if (t.length > 0) {
      const n = t.length > 1 ? t : t[0];
      n && (e.children = n);
    }
  }
  function Ce(e, t) {
    const n = [];
    let u = -1;
    const r = e.passKeys ? new Map() : fe;
    for (; ++u < t.children.length; ) {
      const o = t.children[u];
      let i;
      if (e.passKeys) {
        const e =
          "element" === o.type
            ? o.tagName
            : "mdxJsxFlowElement" === o.type || "mdxJsxTextElement" === o.type
            ? o.name
            : void 0;
        if (e) {
          const t = r.get(e) || 0;
          (i = e + "-" + t), r.set(e, t + 1);
        }
      }
      const l = ye(e, o, i);
      void 0 !== l && n.push(l);
    }
    return n;
  }
  function Ee(e, t, n) {
    const u = (function (e, t) {
      const n = w(t);
      let u = t,
        r = k;
      if (n in e.normal) return e.property[e.normal[n]];
      if (n.length > 4 && "data" === n.slice(0, 4) && G.test(t)) {
        if ("-" === t.charAt(4)) {
          const e = t.slice(5).replace(J, ee);
          u = "data" + e.charAt(0).toUpperCase() + e.slice(1);
        } else {
          const e = t.slice(4);
          if (!J.test(e)) {
            let n = e.replace(Y, Z);
            "-" !== n.charAt(0) && (n = "-" + n), (t = "data" + n);
          }
        }
        r = R;
      }
      return new r(u, t);
    })(e.schema, t);
    if (
      !(
        null === n ||
        void 0 === n ||
        ("number" === typeof n && Number.isNaN(n))
      )
    ) {
      if (
        (Array.isArray(n) &&
          (n = u.commaSeparated
            ? (function (e, t) {
                const n = t || {};
                return ("" === e[e.length - 1] ? [...e, ""] : e)
                  .join(
                    (n.padRight ? " " : "") +
                      "," +
                      (!1 === n.padLeft ? "" : " ")
                  )
                  .trim();
              })(n)
            : n.join(" ").trim()),
        "style" === u.property)
      ) {
        let t =
          "object" === typeof n
            ? n
            : (function (e, t) {
                try {
                  return ne(t, { reactCompat: !0 });
                } catch (n) {
                  if (e.ignoreInvalidStyle) return {};
                  const t = n,
                    u = new ce("Cannot parse `style` attribute", {
                      ancestors: e.ancestors,
                      cause: t,
                      ruleId: "style",
                      source: "hast-util-to-jsx-runtime",
                    });
                  throw (
                    ((u.file = e.filePath || void 0),
                    (u.url = me + "#cannot-parse-style-attribute"),
                    u)
                  );
                }
              })(e, String(n));
        return (
          "css" === e.stylePropertyNameCase &&
            (t = (function (e) {
              const t = {};
              let n;
              for (n in e) de.call(e, n) && (t[we(n)] = e[n]);
              return t;
            })(t)),
          ["style", t]
        );
      }
      return [
        "react" === e.elementAttributeNameCase && u.space
          ? te[u.property] || u.property
          : u.attribute,
        n,
      ];
    }
  }
  function be(e, t, n) {
    let u;
    if (n)
      if (t.includes(".")) {
        const e = t.split(".");
        let n,
          r = -1;
        for (; ++r < e.length; ) {
          const t = F(e[r])
            ? { type: "Identifier", name: e[r] }
            : { type: "Literal", value: e[r] };
          n = n
            ? {
                type: "MemberExpression",
                object: n,
                property: t,
                computed: Boolean(r && "Literal" === t.type),
                optional: !1,
              }
            : t;
        }
        u = n;
      } else
        u =
          F(t) && !/^[a-z]/.test(t)
            ? { type: "Identifier", name: t }
            : { type: "Literal", value: t };
    else u = { type: "Literal", value: t };
    if ("Literal" === u.type) {
      const t = u.value;
      return de.call(e.components, t) ? e.components[t] : t;
    }
    if (e.evaluater) return e.evaluater.evaluateExpression(u);
    Ae(e);
  }
  function Ae(e, t) {
    const n = new ce("Cannot handle MDX estrees without `createEvaluater`", {
      ancestors: e.ancestors,
      place: t,
      ruleId: "mdx-estree",
      source: "hast-util-to-jsx-runtime",
    });
    throw (
      ((n.file = e.filePath || void 0),
      (n.url = me + "#cannot-handle-mdx-estrees-without-createevaluater"),
      n)
    );
  }
  function we(e) {
    let t = e.replace(pe, ke);
    return "ms-" === t.slice(0, 3) && (t = "-" + t), t;
  }
  function ke(e) {
    return "-" + e.toLowerCase();
  }
  const xe = {
      action: ["form"],
      cite: ["blockquote", "del", "ins", "q"],
      data: ["object"],
      formAction: ["button", "input"],
      href: ["a", "area", "base", "link"],
      icon: ["menuitem"],
      itemId: null,
      manifest: ["html"],
      ping: ["a", "area"],
      poster: ["video"],
      src: [
        "audio",
        "embed",
        "iframe",
        "img",
        "input",
        "script",
        "source",
        "track",
        "video",
      ],
    },
    Se = {};
  function Be(e, t, n) {
    if (
      (function (e) {
        return Boolean(e && "object" === typeof e);
      })(e)
    ) {
      if ("value" in e) return "html" !== e.type || n ? e.value : "";
      if (t && "alt" in e && e.alt) return e.alt;
      if ("children" in e) return _e(e.children, t, n);
    }
    return Array.isArray(e) ? _e(e, t, n) : "";
  }
  function _e(e, t, n) {
    const u = [];
    let r = -1;
    for (; ++r < e.length; ) u[r] = Be(e[r], t, n);
    return u.join("");
  }
  function Pe(e, t, n, u) {
    const r = e.length;
    let o,
      i = 0;
    if (
      ((t = t < 0 ? (-t > r ? 0 : r + t) : t > r ? r : t),
      (n = n > 0 ? n : 0),
      u.length < 1e4)
    )
      (o = Array.from(u)), o.unshift(t, n), e.splice(...o);
    else
      for (n && e.splice(t, n); i < u.length; )
        (o = u.slice(i, i + 1e4)),
          o.unshift(t, 0),
          e.splice(...o),
          (i += 1e4),
          (t += 1e4);
  }
  function Te(e, t) {
    return e.length > 0 ? (Pe(e, e.length, 0, t), e) : t;
  }
  class Oe {
    constructor(e) {
      (this.left = e ? [...e] : []), (this.right = []);
    }
    get(e) {
      if (e < 0 || e >= this.left.length + this.right.length)
        throw new RangeError(
          "Cannot access index `" +
            e +
            "` in a splice buffer of size `" +
            (this.left.length + this.right.length) +
            "`"
        );
      return e < this.left.length
        ? this.left[e]
        : this.right[this.right.length - e + this.left.length - 1];
    }
    get length() {
      return this.left.length + this.right.length;
    }
    shift() {
      return this.setCursor(0), this.right.pop();
    }
    slice(e, t) {
      const n = null === t || void 0 === t ? Number.POSITIVE_INFINITY : t;
      return n < this.left.length
        ? this.left.slice(e, n)
        : e > this.left.length
        ? this.right
            .slice(
              this.right.length - n + this.left.length,
              this.right.length - e + this.left.length
            )
            .reverse()
        : this.left
            .slice(e)
            .concat(
              this.right
                .slice(this.right.length - n + this.left.length)
                .reverse()
            );
    }
    splice(e, t, n) {
      const u = t || 0;
      this.setCursor(Math.trunc(e));
      const r = this.right.splice(
        this.right.length - u,
        Number.POSITIVE_INFINITY
      );
      return n && Ie(this.left, n), r.reverse();
    }
    pop() {
      return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
    }
    push(e) {
      this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e);
    }
    pushMany(e) {
      this.setCursor(Number.POSITIVE_INFINITY), Ie(this.left, e);
    }
    unshift(e) {
      this.setCursor(0), this.right.push(e);
    }
    unshiftMany(e) {
      this.setCursor(0), Ie(this.right, e.reverse());
    }
    setCursor(e) {
      if (
        !(
          e === this.left.length ||
          (e > this.left.length && 0 === this.right.length) ||
          (e < 0 && 0 === this.left.length)
        )
      )
        if (e < this.left.length) {
          const t = this.left.splice(e, Number.POSITIVE_INFINITY);
          Ie(this.right, t.reverse());
        } else {
          const t = this.right.splice(
            this.left.length + this.right.length - e,
            Number.POSITIVE_INFINITY
          );
          Ie(this.left, t.reverse());
        }
    }
  }
  function Ie(e, t) {
    let n = 0;
    if (t.length < 1e4) e.push(...t);
    else for (; n < t.length; ) e.push(...t.slice(n, n + 1e4)), (n += 1e4);
  }
  function Ne(e) {
    const t = {};
    let n,
      u,
      r,
      o,
      i,
      l,
      a,
      s = -1;
    const c = new Oe(e);
    for (; ++s < c.length; ) {
      for (; s in t; ) s = t[s];
      if (
        ((n = c.get(s)),
        s &&
          "chunkFlow" === n[1].type &&
          "listItemPrefix" === c.get(s - 1)[1].type &&
          ((l = n[1]._tokenizer.events),
          (r = 0),
          r < l.length && "lineEndingBlank" === l[r][1].type && (r += 2),
          r < l.length && "content" === l[r][1].type))
      )
        for (; ++r < l.length && "content" !== l[r][1].type; )
          "chunkText" === l[r][1].type &&
            ((l[r][1]._isInFirstContentOfListItem = !0), r++);
      if ("enter" === n[0])
        n[1].contentType && (Object.assign(t, Le(c, s)), (s = t[s]), (a = !0));
      else if (n[1]._container) {
        for (r = s, u = void 0; r--; )
          if (
            ((o = c.get(r)),
            "lineEnding" === o[1].type || "lineEndingBlank" === o[1].type)
          )
            "enter" === o[0] &&
              (u && (c.get(u)[1].type = "lineEndingBlank"),
              (o[1].type = "lineEnding"),
              (u = r));
          else if ("linePrefix" !== o[1].type && "listItemIndent" !== o[1].type)
            break;
        u &&
          ((n[1].end = h({}, c.get(u)[1].start)),
          (i = c.slice(u, s)),
          i.unshift(n),
          c.splice(u, s - u + 1, i));
      }
    }
    return Pe(e, 0, Number.POSITIVE_INFINITY, c.slice(0)), !a;
  }
  function Le(e, t) {
    const n = e.get(t)[1],
      u = e.get(t)[2];
    let r = t - 1;
    const o = [];
    let i = n._tokenizer;
    i ||
      ((i = u.parser[n.contentType](n.start)),
      n._contentTypeTextTrailing && (i._contentTypeTextTrailing = !0));
    const l = i.events,
      a = [],
      s = {};
    let c,
      d,
      f = -1,
      p = n,
      h = 0,
      D = 0;
    const m = [D];
    for (; p; ) {
      for (; e.get(++r)[1] !== p; );
      o.push(r),
        p._tokenizer ||
          ((c = u.sliceStream(p)),
          p.next || c.push(null),
          d && i.defineSkip(p.start),
          p._isInFirstContentOfListItem &&
            (i._gfmTasklistFirstContentOfListItem = !0),
          i.write(c),
          p._isInFirstContentOfListItem &&
            (i._gfmTasklistFirstContentOfListItem = void 0)),
        (d = p),
        (p = p.next);
    }
    for (p = n; ++f < l.length; )
      "exit" === l[f][0] &&
        "enter" === l[f - 1][0] &&
        l[f][1].type === l[f - 1][1].type &&
        l[f][1].start.line !== l[f][1].end.line &&
        ((D = f + 1),
        m.push(D),
        (p._tokenizer = void 0),
        (p.previous = void 0),
        (p = p.next));
    for (
      i.events = [],
        p ? ((p._tokenizer = void 0), (p.previous = void 0)) : m.pop(),
        f = m.length;
      f--;

    ) {
      const t = l.slice(m[f], m[f + 1]),
        n = o.pop();
      a.push([n, n + t.length - 1]), e.splice(n, 2, t);
    }
    for (a.reverse(), f = -1; ++f < a.length; )
      (s[h + a[f][0]] = h + a[f][1]), (h += a[f][1] - a[f][0] - 1);
    return s;
  }
  const Re = {}.hasOwnProperty;
  function ze(e, t) {
    let n;
    for (n in t) {
      const u = (Re.call(e, n) ? e[n] : void 0) || (e[n] = {}),
        r = t[n];
      let o;
      if (r)
        for (o in r) {
          Re.call(u, o) || (u[o] = []);
          const e = r[o];
          Me(u[o], Array.isArray(e) ? e : e ? [e] : []);
        }
    }
  }
  function Me(e, t) {
    let n = -1;
    const u = [];
    for (; ++n < t.length; ) ("after" === t[n].add ? e : u).push(t[n]);
    Pe(e, 0, 0, u);
  }
  const je = Ge(/[A-Za-z]/),
    Ue = Ge(/[\dA-Za-z]/),
    He = Ge(/[#-'*+\--9=?A-Z^-~]/);
  function qe(e) {
    return null !== e && (e < 32 || 127 === e);
  }
  const Ve = Ge(/\d/),
    We = Ge(/[\dA-Fa-f]/),
    $e = Ge(/[!-/:-@[-`{-~]/);
  function Qe(e) {
    return null !== e && e < -2;
  }
  function Ke(e) {
    return null !== e && (e < 0 || 32 === e);
  }
  function Xe(e) {
    return -2 === e || -1 === e || 32 === e;
  }
  const Ye = Ge(
      /(?:[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F])|(?:[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C1\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2429\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E5\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBD2\uFD40-\uFD4F\uFD90\uFD91\uFDC8-\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD803[\uDD8E\uDD8F\uDED1-\uDED8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDC00-\uDCEF\uDCFA-\uDCFC\uDD00-\uDEB3\uDEBA-\uDED0\uDEE0-\uDEF0\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED8\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0-\uDCBB\uDCC0\uDCC1\uDCD0-\uDCD8\uDD00-\uDE57\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF-\uDEF8\uDF00-\uDF92\uDF94-\uDFEF\uDFFA])/
    ),
    Je = Ge(/\s/);
  function Ge(e) {
    return function (t) {
      return null !== t && t > -1 && e.test(String.fromCharCode(t));
    };
  }
  function Ze(e, t, n, u) {
    const r = u ? u - 1 : Number.POSITIVE_INFINITY;
    let o = 0;
    return function (u) {
      if (Xe(u)) return e.enter(n), i(u);
      return t(u);
    };
    function i(u) {
      return Xe(u) && o++ < r ? (e.consume(u), i) : (e.exit(n), t(u));
    }
  }
  const et = {
    tokenize: function (e) {
      const t = e.attempt(
        this.parser.constructs.contentInitial,
        function (n) {
          if (null === n) return void e.consume(n);
          return (
            e.enter("lineEnding"),
            e.consume(n),
            e.exit("lineEnding"),
            Ze(e, t, "linePrefix")
          );
        },
        function (t) {
          return e.enter("paragraph"), u(t);
        }
      );
      let n;
      return t;
      function u(t) {
        const u = e.enter("chunkText", { contentType: "text", previous: n });
        return n && (n.next = u), (n = u), r(t);
      }
      function r(t) {
        return null === t
          ? (e.exit("chunkText"), e.exit("paragraph"), void e.consume(t))
          : Qe(t)
          ? (e.consume(t), e.exit("chunkText"), u)
          : (e.consume(t), r);
      }
    },
  };
  const tt = {
      tokenize: function (e) {
        const t = this,
          n = [];
        let u,
          r,
          o,
          i = 0;
        return l;
        function l(u) {
          if (i < n.length) {
            const r = n[i];
            return (
              (t.containerState = r[1]), e.attempt(r[0].continuation, a, s)(u)
            );
          }
          return s(u);
        }
        function a(e) {
          if ((i++, t.containerState._closeFlow)) {
            (t.containerState._closeFlow = void 0), u && v();
            const n = t.events.length;
            let r,
              o = n;
            for (; o--; )
              if (
                "exit" === t.events[o][0] &&
                "chunkFlow" === t.events[o][1].type
              ) {
                r = t.events[o][1].end;
                break;
              }
            y(i);
            let l = n;
            for (; l < t.events.length; ) (t.events[l][1].end = h({}, r)), l++;
            return (
              Pe(t.events, o + 1, 0, t.events.slice(n)),
              (t.events.length = l),
              s(e)
            );
          }
          return l(e);
        }
        function s(r) {
          if (i === n.length) {
            if (!u) return f(r);
            if (u.currentConstruct && u.currentConstruct.concrete) return D(r);
            t.interrupt = Boolean(
              u.currentConstruct && !u._gfmTableDynamicInterruptHack
            );
          }
          return (t.containerState = {}), e.check(nt, c, d)(r);
        }
        function c(e) {
          return u && v(), y(i), f(e);
        }
        function d(e) {
          return (
            (t.parser.lazy[t.now().line] = i !== n.length),
            (o = t.now().offset),
            D(e)
          );
        }
        function f(n) {
          return (t.containerState = {}), e.attempt(nt, p, D)(n);
        }
        function p(e) {
          return i++, n.push([t.currentConstruct, t.containerState]), f(e);
        }
        function D(n) {
          return null === n
            ? (u && v(), y(0), void e.consume(n))
            : ((u = u || t.parser.flow(t.now())),
              e.enter("chunkFlow", {
                _tokenizer: u,
                contentType: "flow",
                previous: r,
              }),
              m(n));
        }
        function m(n) {
          return null === n
            ? (g(e.exit("chunkFlow"), !0), y(0), void e.consume(n))
            : Qe(n)
            ? (e.consume(n),
              g(e.exit("chunkFlow")),
              (i = 0),
              (t.interrupt = void 0),
              l)
            : (e.consume(n), m);
        }
        function g(e, n) {
          const l = t.sliceStream(e);
          if (
            (n && l.push(null),
            (e.previous = r),
            r && (r.next = e),
            (r = e),
            u.defineSkip(e.start),
            u.write(l),
            t.parser.lazy[e.start.line])
          ) {
            let e = u.events.length;
            for (; e--; )
              if (
                u.events[e][1].start.offset < o &&
                (!u.events[e][1].end || u.events[e][1].end.offset > o)
              )
                return;
            const n = t.events.length;
            let r,
              l,
              a = n;
            for (; a--; )
              if (
                "exit" === t.events[a][0] &&
                "chunkFlow" === t.events[a][1].type
              ) {
                if (r) {
                  l = t.events[a][1].end;
                  break;
                }
                r = !0;
              }
            for (y(i), e = n; e < t.events.length; )
              (t.events[e][1].end = h({}, l)), e++;
            Pe(t.events, a + 1, 0, t.events.slice(n)), (t.events.length = e);
          }
        }
        function y(u) {
          let r = n.length;
          for (; r-- > u; ) {
            const u = n[r];
            (t.containerState = u[1]), u[0].exit.call(t, e);
          }
          n.length = u;
        }
        function v() {
          u.write([null]),
            (r = void 0),
            (u = void 0),
            (t.containerState._closeFlow = void 0);
        }
      },
    },
    nt = {
      tokenize: function (e, t, n) {
        return Ze(
          e,
          e.attempt(this.parser.constructs.document, t, n),
          "linePrefix",
          this.parser.constructs.disable.null.includes("codeIndented")
            ? void 0
            : 4
        );
      },
    };
  const ut = {
    partial: !0,
    tokenize: function (e, t, n) {
      return function (t) {
        return Xe(t) ? Ze(e, u, "linePrefix")(t) : u(t);
      };
      function u(e) {
        return null === e || Qe(e) ? t(e) : n(e);
      }
    },
  };
  const rt = {
      resolve: function (e) {
        return Ne(e), e;
      },
      tokenize: function (e, t) {
        let n;
        return function (t) {
          return (
            e.enter("content"),
            (n = e.enter("chunkContent", { contentType: "content" })),
            u(t)
          );
        };
        function u(t) {
          return null === t
            ? r(t)
            : Qe(t)
            ? e.check(ot, o, r)(t)
            : (e.consume(t), u);
        }
        function r(n) {
          return e.exit("chunkContent"), e.exit("content"), t(n);
        }
        function o(t) {
          return (
            e.consume(t),
            e.exit("chunkContent"),
            (n.next = e.enter("chunkContent", {
              contentType: "content",
              previous: n,
            })),
            (n = n.next),
            u
          );
        }
      },
    },
    ot = {
      partial: !0,
      tokenize: function (e, t, n) {
        const u = this;
        return function (t) {
          return (
            e.exit("chunkContent"),
            e.enter("lineEnding"),
            e.consume(t),
            e.exit("lineEnding"),
            Ze(e, r, "linePrefix")
          );
        };
        function r(r) {
          if (null === r || Qe(r)) return n(r);
          const o = u.events[u.events.length - 1];
          return !u.parser.constructs.disable.null.includes("codeIndented") &&
            o &&
            "linePrefix" === o[1].type &&
            o[2].sliceSerialize(o[1], !0).length >= 4
            ? t(r)
            : e.interrupt(u.parser.constructs.flow, n, t)(r);
        }
      },
    };
  const it = {
    tokenize: function (e) {
      const t = this,
        n = e.attempt(
          ut,
          function (u) {
            if (null === u) return void e.consume(u);
            return (
              e.enter("lineEndingBlank"),
              e.consume(u),
              e.exit("lineEndingBlank"),
              (t.currentConstruct = void 0),
              n
            );
          },
          e.attempt(
            this.parser.constructs.flowInitial,
            u,
            Ze(
              e,
              e.attempt(this.parser.constructs.flow, u, e.attempt(rt, u)),
              "linePrefix"
            )
          )
        );
      return n;
      function u(u) {
        if (null !== u)
          return (
            e.enter("lineEnding"),
            e.consume(u),
            e.exit("lineEnding"),
            (t.currentConstruct = void 0),
            n
          );
        e.consume(u);
      }
    },
  };
  const lt = { resolveAll: dt() },
    at = ct("string"),
    st = ct("text");
  function ct(e) {
    return {
      resolveAll: dt("text" === e ? ft : void 0),
      tokenize: function (t) {
        const n = this,
          u = this.parser.constructs[e],
          r = t.attempt(u, o, i);
        return o;
        function o(e) {
          return a(e) ? r(e) : i(e);
        }
        function i(e) {
          if (null !== e) return t.enter("data"), t.consume(e), l;
          t.consume(e);
        }
        function l(e) {
          return a(e) ? (t.exit("data"), r(e)) : (t.consume(e), l);
        }
        function a(e) {
          if (null === e) return !0;
          const t = u[e];
          let r = -1;
          if (t)
            for (; ++r < t.length; ) {
              const e = t[r];
              if (!e.previous || e.previous.call(n, n.previous)) return !0;
            }
          return !1;
        }
      },
    };
  }
  function dt(e) {
    return function (t, n) {
      let u,
        r = -1;
      for (; ++r <= t.length; )
        void 0 === u
          ? t[r] && "data" === t[r][1].type && ((u = r), r++)
          : (t[r] && "data" === t[r][1].type) ||
            (r !== u + 2 &&
              ((t[u][1].end = t[r - 1][1].end),
              t.splice(u + 2, r - u - 2),
              (r = u + 2)),
            (u = void 0));
      return e ? e(t, n) : t;
    };
  }
  function ft(e, t) {
    let n = 0;
    for (; ++n <= e.length; )
      if (
        (n === e.length || "lineEnding" === e[n][1].type) &&
        "data" === e[n - 1][1].type
      ) {
        const u = e[n - 1][1],
          r = t.sliceStream(u);
        let o,
          i = r.length,
          l = -1,
          a = 0;
        for (; i--; ) {
          const e = r[i];
          if ("string" === typeof e) {
            for (l = e.length; 32 === e.charCodeAt(l - 1); ) a++, l--;
            if (l) break;
            l = -1;
          } else if (-2 === e) (o = !0), a++;
          else if (-1 !== e) {
            i++;
            break;
          }
        }
        if ((t._contentTypeTextTrailing && n === e.length && (a = 0), a)) {
          const r = {
            type:
              n === e.length || o || a < 2 ? "lineSuffix" : "hardBreakTrailing",
            start: {
              _bufferIndex: i ? l : u.start._bufferIndex + l,
              _index: u.start._index + i,
              line: u.end.line,
              column: u.end.column - a,
              offset: u.end.offset - a,
            },
            end: h({}, u.end),
          };
          (u.end = h({}, r.start)),
            u.start.offset === u.end.offset
              ? Object.assign(u, r)
              : (e.splice(n, 0, ["enter", r, t], ["exit", r, t]), (n += 2));
        }
        n++;
      }
    return e;
  }
  const pt = {
    name: "thematicBreak",
    tokenize: function (e, t, n) {
      let u,
        r = 0;
      return function (t) {
        return (
          e.enter("thematicBreak"),
          (function (e) {
            return (u = e), o(e);
          })(t)
        );
      };
      function o(o) {
        return o === u
          ? (e.enter("thematicBreakSequence"), i(o))
          : r >= 3 && (null === o || Qe(o))
          ? (e.exit("thematicBreak"), t(o))
          : n(o);
      }
      function i(t) {
        return t === u
          ? (e.consume(t), r++, i)
          : (e.exit("thematicBreakSequence"),
            Xe(t) ? Ze(e, o, "whitespace")(t) : o(t));
      }
    },
  };
  const ht = {
      continuation: {
        tokenize: function (e, t, n) {
          const u = this;
          return (u.containerState._closeFlow = void 0), e.check(ut, r, o);
          function r(n) {
            return (
              (u.containerState.furtherBlankLines =
                u.containerState.furtherBlankLines ||
                u.containerState.initialBlankLine),
              Ze(e, t, "listItemIndent", u.containerState.size + 1)(n)
            );
          }
          function o(n) {
            return u.containerState.furtherBlankLines || !Xe(n)
              ? ((u.containerState.furtherBlankLines = void 0),
                (u.containerState.initialBlankLine = void 0),
                i(n))
              : ((u.containerState.furtherBlankLines = void 0),
                (u.containerState.initialBlankLine = void 0),
                e.attempt(mt, t, i)(n));
          }
          function i(r) {
            return (
              (u.containerState._closeFlow = !0),
              (u.interrupt = void 0),
              Ze(
                e,
                e.attempt(ht, t, n),
                "linePrefix",
                u.parser.constructs.disable.null.includes("codeIndented")
                  ? void 0
                  : 4
              )(r)
            );
          }
        },
      },
      exit: function (e) {
        e.exit(this.containerState.type);
      },
      name: "list",
      tokenize: function (e, t, n) {
        const u = this,
          r = u.events[u.events.length - 1];
        let o =
            r && "linePrefix" === r[1].type
              ? r[2].sliceSerialize(r[1], !0).length
              : 0,
          i = 0;
        return function (t) {
          const r =
            u.containerState.type ||
            (42 === t || 43 === t || 45 === t
              ? "listUnordered"
              : "listOrdered");
          if (
            "listUnordered" === r
              ? !u.containerState.marker || t === u.containerState.marker
              : Ve(t)
          ) {
            if (
              (u.containerState.type ||
                ((u.containerState.type = r), e.enter(r, { _container: !0 })),
              "listUnordered" === r)
            )
              return (
                e.enter("listItemPrefix"),
                42 === t || 45 === t ? e.check(pt, n, a)(t) : a(t)
              );
            if (!u.interrupt || 49 === t)
              return e.enter("listItemPrefix"), e.enter("listItemValue"), l(t);
          }
          return n(t);
        };
        function l(t) {
          return Ve(t) && ++i < 10
            ? (e.consume(t), l)
            : (!u.interrupt || i < 2) &&
              (u.containerState.marker
                ? t === u.containerState.marker
                : 41 === t || 46 === t)
            ? (e.exit("listItemValue"), a(t))
            : n(t);
        }
        function a(t) {
          return (
            e.enter("listItemMarker"),
            e.consume(t),
            e.exit("listItemMarker"),
            (u.containerState.marker = u.containerState.marker || t),
            e.check(ut, u.interrupt ? n : s, e.attempt(Dt, d, c))
          );
        }
        function s(e) {
          return (u.containerState.initialBlankLine = !0), o++, d(e);
        }
        function c(t) {
          return Xe(t)
            ? (e.enter("listItemPrefixWhitespace"),
              e.consume(t),
              e.exit("listItemPrefixWhitespace"),
              d)
            : n(t);
        }
        function d(n) {
          return (
            (u.containerState.size =
              o + u.sliceSerialize(e.exit("listItemPrefix"), !0).length),
            t(n)
          );
        }
      },
    },
    Dt = {
      partial: !0,
      tokenize: function (e, t, n) {
        const u = this;
        return Ze(
          e,
          function (e) {
            const r = u.events[u.events.length - 1];
            return !Xe(e) && r && "listItemPrefixWhitespace" === r[1].type
              ? t(e)
              : n(e);
          },
          "listItemPrefixWhitespace",
          u.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5
        );
      },
    },
    mt = {
      partial: !0,
      tokenize: function (e, t, n) {
        const u = this;
        return Ze(
          e,
          function (e) {
            const r = u.events[u.events.length - 1];
            return r &&
              "listItemIndent" === r[1].type &&
              r[2].sliceSerialize(r[1], !0).length === u.containerState.size
              ? t(e)
              : n(e);
          },
          "listItemIndent",
          u.containerState.size + 1
        );
      },
    };
  const gt = {
    continuation: {
      tokenize: function (e, t, n) {
        const u = this;
        return function (t) {
          if (Xe(t))
            return Ze(
              e,
              r,
              "linePrefix",
              u.parser.constructs.disable.null.includes("codeIndented")
                ? void 0
                : 4
            )(t);
          return r(t);
        };
        function r(u) {
          return e.attempt(gt, t, n)(u);
        }
      },
    },
    exit: function (e) {
      e.exit("blockQuote");
    },
    name: "blockQuote",
    tokenize: function (e, t, n) {
      const u = this;
      return function (t) {
        if (62 === t) {
          const n = u.containerState;
          return (
            n.open ||
              (e.enter("blockQuote", { _container: !0 }), (n.open = !0)),
            e.enter("blockQuotePrefix"),
            e.enter("blockQuoteMarker"),
            e.consume(t),
            e.exit("blockQuoteMarker"),
            r
          );
        }
        return n(t);
      };
      function r(n) {
        return Xe(n)
          ? (e.enter("blockQuotePrefixWhitespace"),
            e.consume(n),
            e.exit("blockQuotePrefixWhitespace"),
            e.exit("blockQuotePrefix"),
            t)
          : (e.exit("blockQuotePrefix"), t(n));
      }
    },
  };
  function yt(e, t, n, u, r, o, i, l, a) {
    const s = a || Number.POSITIVE_INFINITY;
    let c = 0;
    return function (t) {
      if (60 === t)
        return e.enter(u), e.enter(r), e.enter(o), e.consume(t), e.exit(o), d;
      if (null === t || 32 === t || 41 === t || qe(t)) return n(t);
      return (
        e.enter(u),
        e.enter(i),
        e.enter(l),
        e.enter("chunkString", { contentType: "string" }),
        h(t)
      );
    };
    function d(n) {
      return 62 === n
        ? (e.enter(o), e.consume(n), e.exit(o), e.exit(r), e.exit(u), t)
        : (e.enter(l), e.enter("chunkString", { contentType: "string" }), f(n));
    }
    function f(t) {
      return 62 === t
        ? (e.exit("chunkString"), e.exit(l), d(t))
        : null === t || 60 === t || Qe(t)
        ? n(t)
        : (e.consume(t), 92 === t ? p : f);
    }
    function p(t) {
      return 60 === t || 62 === t || 92 === t ? (e.consume(t), f) : f(t);
    }
    function h(r) {
      return c || (null !== r && 41 !== r && !Ke(r))
        ? c < s && 40 === r
          ? (e.consume(r), c++, h)
          : 41 === r
          ? (e.consume(r), c--, h)
          : null === r || 32 === r || 40 === r || qe(r)
          ? n(r)
          : (e.consume(r), 92 === r ? D : h)
        : (e.exit("chunkString"), e.exit(l), e.exit(i), e.exit(u), t(r));
    }
    function D(t) {
      return 40 === t || 41 === t || 92 === t ? (e.consume(t), h) : h(t);
    }
  }
  function vt(e, t, n, u, r, o) {
    const i = this;
    let l,
      a = 0;
    return function (t) {
      return e.enter(u), e.enter(r), e.consume(t), e.exit(r), e.enter(o), s;
    };
    function s(d) {
      return a > 999 ||
        null === d ||
        91 === d ||
        (93 === d && !l) ||
        (94 === d && !a && "_hiddenFootnoteSupport" in i.parser.constructs)
        ? n(d)
        : 93 === d
        ? (e.exit(o), e.enter(r), e.consume(d), e.exit(r), e.exit(u), t)
        : Qe(d)
        ? (e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), s)
        : (e.enter("chunkString", { contentType: "string" }), c(d));
    }
    function c(t) {
      return null === t || 91 === t || 93 === t || Qe(t) || a++ > 999
        ? (e.exit("chunkString"), s(t))
        : (e.consume(t), l || (l = !Xe(t)), 92 === t ? d : c);
    }
    function d(t) {
      return 91 === t || 92 === t || 93 === t ? (e.consume(t), a++, c) : c(t);
    }
  }
  function Ft(e, t, n, u, r, o) {
    let i;
    return function (t) {
      if (34 === t || 39 === t || 40 === t)
        return (
          e.enter(u),
          e.enter(r),
          e.consume(t),
          e.exit(r),
          (i = 40 === t ? 41 : t),
          l
        );
      return n(t);
    };
    function l(n) {
      return n === i
        ? (e.enter(r), e.consume(n), e.exit(r), e.exit(u), t)
        : (e.enter(o), a(n));
    }
    function a(t) {
      return t === i
        ? (e.exit(o), l(i))
        : null === t
        ? n(t)
        : Qe(t)
        ? (e.enter("lineEnding"),
          e.consume(t),
          e.exit("lineEnding"),
          Ze(e, a, "linePrefix"))
        : (e.enter("chunkString", { contentType: "string" }), s(t));
    }
    function s(t) {
      return t === i || null === t || Qe(t)
        ? (e.exit("chunkString"), a(t))
        : (e.consume(t), 92 === t ? c : s);
    }
    function c(t) {
      return t === i || 92 === t ? (e.consume(t), s) : s(t);
    }
  }
  function Ct(e, t) {
    let n;
    return function u(r) {
      if (Qe(r))
        return (
          e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), (n = !0), u
        );
      if (Xe(r)) return Ze(e, u, n ? "linePrefix" : "lineSuffix")(r);
      return t(r);
    };
  }
  function Et(e) {
    return e
      .replace(/[\t\n\r ]+/g, " ")
      .replace(/^ | $/g, "")
      .toLowerCase()
      .toUpperCase();
  }
  const bt = {
      name: "definition",
      tokenize: function (e, t, n) {
        const u = this;
        let r;
        return function (t) {
          return (
            e.enter("definition"),
            (function (t) {
              return vt.call(
                u,
                e,
                o,
                n,
                "definitionLabel",
                "definitionLabelMarker",
                "definitionLabelString"
              )(t);
            })(t)
          );
        };
        function o(t) {
          return (
            (r = Et(
              u.sliceSerialize(u.events[u.events.length - 1][1]).slice(1, -1)
            )),
            58 === t
              ? (e.enter("definitionMarker"),
                e.consume(t),
                e.exit("definitionMarker"),
                i)
              : n(t)
          );
        }
        function i(t) {
          return Ke(t) ? Ct(e, l)(t) : l(t);
        }
        function l(t) {
          return yt(
            e,
            a,
            n,
            "definitionDestination",
            "definitionDestinationLiteral",
            "definitionDestinationLiteralMarker",
            "definitionDestinationRaw",
            "definitionDestinationString"
          )(t);
        }
        function a(t) {
          return e.attempt(At, s, s)(t);
        }
        function s(t) {
          return Xe(t) ? Ze(e, c, "whitespace")(t) : c(t);
        }
        function c(o) {
          return null === o || Qe(o)
            ? (e.exit("definition"), u.parser.defined.push(r), t(o))
            : n(o);
        }
      },
    },
    At = {
      partial: !0,
      tokenize: function (e, t, n) {
        return function (t) {
          return Ke(t) ? Ct(e, u)(t) : n(t);
        };
        function u(t) {
          return Ft(
            e,
            r,
            n,
            "definitionTitle",
            "definitionTitleMarker",
            "definitionTitleString"
          )(t);
        }
        function r(t) {
          return Xe(t) ? Ze(e, o, "whitespace")(t) : o(t);
        }
        function o(e) {
          return null === e || Qe(e) ? t(e) : n(e);
        }
      },
    };
  const wt = {
      name: "codeIndented",
      tokenize: function (e, t, n) {
        const u = this;
        return function (t) {
          return e.enter("codeIndented"), Ze(e, r, "linePrefix", 5)(t);
        };
        function r(e) {
          const t = u.events[u.events.length - 1];
          return t &&
            "linePrefix" === t[1].type &&
            t[2].sliceSerialize(t[1], !0).length >= 4
            ? o(e)
            : n(e);
        }
        function o(t) {
          return null === t
            ? l(t)
            : Qe(t)
            ? e.attempt(kt, o, l)(t)
            : (e.enter("codeFlowValue"), i(t));
        }
        function i(t) {
          return null === t || Qe(t)
            ? (e.exit("codeFlowValue"), o(t))
            : (e.consume(t), i);
        }
        function l(n) {
          return e.exit("codeIndented"), t(n);
        }
      },
    },
    kt = {
      partial: !0,
      tokenize: function (e, t, n) {
        const u = this;
        return r;
        function r(t) {
          return u.parser.lazy[u.now().line]
            ? n(t)
            : Qe(t)
            ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), r)
            : Ze(e, o, "linePrefix", 5)(t);
        }
        function o(e) {
          const o = u.events[u.events.length - 1];
          return o &&
            "linePrefix" === o[1].type &&
            o[2].sliceSerialize(o[1], !0).length >= 4
            ? t(e)
            : Qe(e)
            ? r(e)
            : n(e);
        }
      },
    };
  const xt = {
    name: "headingAtx",
    resolve: function (e, t) {
      let n,
        u,
        r = e.length - 2,
        o = 3;
      "whitespace" === e[o][1].type && (o += 2);
      r - 2 > o && "whitespace" === e[r][1].type && (r -= 2);
      "atxHeadingSequence" === e[r][1].type &&
        (o === r - 1 || (r - 4 > o && "whitespace" === e[r - 2][1].type)) &&
        (r -= o + 1 === r ? 2 : 4);
      r > o &&
        ((n = {
          type: "atxHeadingText",
          start: e[o][1].start,
          end: e[r][1].end,
        }),
        (u = {
          type: "chunkText",
          start: e[o][1].start,
          end: e[r][1].end,
          contentType: "text",
        }),
        Pe(e, o, r - o + 1, [
          ["enter", n, t],
          ["enter", u, t],
          ["exit", u, t],
          ["exit", n, t],
        ]));
      return e;
    },
    tokenize: function (e, t, n) {
      let u = 0;
      return function (t) {
        return (
          e.enter("atxHeading"),
          (function (t) {
            return e.enter("atxHeadingSequence"), r(t);
          })(t)
        );
      };
      function r(t) {
        return 35 === t && u++ < 6
          ? (e.consume(t), r)
          : null === t || Ke(t)
          ? (e.exit("atxHeadingSequence"), o(t))
          : n(t);
      }
      function o(n) {
        return 35 === n
          ? (e.enter("atxHeadingSequence"), i(n))
          : null === n || Qe(n)
          ? (e.exit("atxHeading"), t(n))
          : Xe(n)
          ? Ze(e, o, "whitespace")(n)
          : (e.enter("atxHeadingText"), l(n));
      }
      function i(t) {
        return 35 === t
          ? (e.consume(t), i)
          : (e.exit("atxHeadingSequence"), o(t));
      }
      function l(t) {
        return null === t || 35 === t || Ke(t)
          ? (e.exit("atxHeadingText"), o(t))
          : (e.consume(t), l);
      }
    },
  };
  const St = {
    name: "setextUnderline",
    resolveTo: function (e, t) {
      let n,
        u,
        r,
        o = e.length;
      for (; o--; )
        if ("enter" === e[o][0]) {
          if ("content" === e[o][1].type) {
            n = o;
            break;
          }
          "paragraph" === e[o][1].type && (u = o);
        } else
          "content" === e[o][1].type && e.splice(o, 1),
            r || "definition" !== e[o][1].type || (r = o);
      const i = {
        type: "setextHeading",
        start: h({}, e[n][1].start),
        end: h({}, e[e.length - 1][1].end),
      };
      (e[u][1].type = "setextHeadingText"),
        r
          ? (e.splice(u, 0, ["enter", i, t]),
            e.splice(r + 1, 0, ["exit", e[n][1], t]),
            (e[n][1].end = h({}, e[r][1].end)))
          : (e[n][1] = i);
      return e.push(["exit", i, t]), e;
    },
    tokenize: function (e, t, n) {
      const u = this;
      let r;
      return function (t) {
        let i,
          l = u.events.length;
        for (; l--; )
          if (
            "lineEnding" !== u.events[l][1].type &&
            "linePrefix" !== u.events[l][1].type &&
            "content" !== u.events[l][1].type
          ) {
            i = "paragraph" === u.events[l][1].type;
            break;
          }
        if (!u.parser.lazy[u.now().line] && (u.interrupt || i))
          return (
            e.enter("setextHeadingLine"),
            (r = t),
            (function (t) {
              return e.enter("setextHeadingLineSequence"), o(t);
            })(t)
          );
        return n(t);
      };
      function o(t) {
        return t === r
          ? (e.consume(t), o)
          : (e.exit("setextHeadingLineSequence"),
            Xe(t) ? Ze(e, i, "lineSuffix")(t) : i(t));
      }
      function i(u) {
        return null === u || Qe(u) ? (e.exit("setextHeadingLine"), t(u)) : n(u);
      }
    },
  };
  const Bt = [
      "address",
      "article",
      "aside",
      "base",
      "basefont",
      "blockquote",
      "body",
      "caption",
      "center",
      "col",
      "colgroup",
      "dd",
      "details",
      "dialog",
      "dir",
      "div",
      "dl",
      "dt",
      "fieldset",
      "figcaption",
      "figure",
      "footer",
      "form",
      "frame",
      "frameset",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "head",
      "header",
      "hr",
      "html",
      "iframe",
      "legend",
      "li",
      "link",
      "main",
      "menu",
      "menuitem",
      "nav",
      "noframes",
      "ol",
      "optgroup",
      "option",
      "p",
      "param",
      "search",
      "section",
      "summary",
      "table",
      "tbody",
      "td",
      "tfoot",
      "th",
      "thead",
      "title",
      "tr",
      "track",
      "ul",
    ],
    _t = ["pre", "script", "style", "textarea"],
    Pt = {
      concrete: !0,
      name: "htmlFlow",
      resolveTo: function (e) {
        let t = e.length;
        for (; t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type); );
        t > 1 &&
          "linePrefix" === e[t - 2][1].type &&
          ((e[t][1].start = e[t - 2][1].start),
          (e[t + 1][1].start = e[t - 2][1].start),
          e.splice(t - 2, 2));
        return e;
      },
      tokenize: function (e, t, n) {
        const u = this;
        let r, o, i, l, a;
        return function (t) {
          return (function (t) {
            return (
              e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), s
            );
          })(t);
        };
        function s(l) {
          return 33 === l
            ? (e.consume(l), c)
            : 47 === l
            ? (e.consume(l), (o = !0), p)
            : 63 === l
            ? (e.consume(l), (r = 3), u.interrupt ? t : I)
            : je(l)
            ? (e.consume(l), (i = String.fromCharCode(l)), h)
            : n(l);
        }
        function c(o) {
          return 45 === o
            ? (e.consume(o), (r = 2), d)
            : 91 === o
            ? (e.consume(o), (r = 5), (l = 0), f)
            : je(o)
            ? (e.consume(o), (r = 4), u.interrupt ? t : I)
            : n(o);
        }
        function d(r) {
          return 45 === r ? (e.consume(r), u.interrupt ? t : I) : n(r);
        }
        function f(r) {
          const o = "CDATA[";
          return r === o.charCodeAt(l++)
            ? (e.consume(r), 6 === l ? (u.interrupt ? t : k) : f)
            : n(r);
        }
        function p(t) {
          return je(t) ? (e.consume(t), (i = String.fromCharCode(t)), h) : n(t);
        }
        function h(l) {
          if (null === l || 47 === l || 62 === l || Ke(l)) {
            const a = 47 === l,
              s = i.toLowerCase();
            return a || o || !_t.includes(s)
              ? Bt.includes(i.toLowerCase())
                ? ((r = 6), a ? (e.consume(l), D) : u.interrupt ? t(l) : k(l))
                : ((r = 7),
                  u.interrupt && !u.parser.lazy[u.now().line]
                    ? n(l)
                    : o
                    ? m(l)
                    : g(l))
              : ((r = 1), u.interrupt ? t(l) : k(l));
          }
          return 45 === l || Ue(l)
            ? (e.consume(l), (i += String.fromCharCode(l)), h)
            : n(l);
        }
        function D(r) {
          return 62 === r ? (e.consume(r), u.interrupt ? t : k) : n(r);
        }
        function m(t) {
          return Xe(t) ? (e.consume(t), m) : A(t);
        }
        function g(t) {
          return 47 === t
            ? (e.consume(t), A)
            : 58 === t || 95 === t || je(t)
            ? (e.consume(t), y)
            : Xe(t)
            ? (e.consume(t), g)
            : A(t);
        }
        function y(t) {
          return 45 === t || 46 === t || 58 === t || 95 === t || Ue(t)
            ? (e.consume(t), y)
            : v(t);
        }
        function v(t) {
          return 61 === t
            ? (e.consume(t), F)
            : Xe(t)
            ? (e.consume(t), v)
            : g(t);
        }
        function F(t) {
          return null === t || 60 === t || 61 === t || 62 === t || 96 === t
            ? n(t)
            : 34 === t || 39 === t
            ? (e.consume(t), (a = t), C)
            : Xe(t)
            ? (e.consume(t), F)
            : E(t);
        }
        function C(t) {
          return t === a
            ? (e.consume(t), (a = null), b)
            : null === t || Qe(t)
            ? n(t)
            : (e.consume(t), C);
        }
        function E(t) {
          return null === t ||
            34 === t ||
            39 === t ||
            47 === t ||
            60 === t ||
            61 === t ||
            62 === t ||
            96 === t ||
            Ke(t)
            ? v(t)
            : (e.consume(t), E);
        }
        function b(e) {
          return 47 === e || 62 === e || Xe(e) ? g(e) : n(e);
        }
        function A(t) {
          return 62 === t ? (e.consume(t), w) : n(t);
        }
        function w(t) {
          return null === t || Qe(t) ? k(t) : Xe(t) ? (e.consume(t), w) : n(t);
        }
        function k(t) {
          return 45 === t && 2 === r
            ? (e.consume(t), _)
            : 60 === t && 1 === r
            ? (e.consume(t), P)
            : 62 === t && 4 === r
            ? (e.consume(t), N)
            : 63 === t && 3 === r
            ? (e.consume(t), I)
            : 93 === t && 5 === r
            ? (e.consume(t), O)
            : !Qe(t) || (6 !== r && 7 !== r)
            ? null === t || Qe(t)
              ? (e.exit("htmlFlowData"), x(t))
              : (e.consume(t), k)
            : (e.exit("htmlFlowData"), e.check(Tt, L, x)(t));
        }
        function x(t) {
          return e.check(Ot, S, L)(t);
        }
        function S(t) {
          return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), B;
        }
        function B(t) {
          return null === t || Qe(t) ? x(t) : (e.enter("htmlFlowData"), k(t));
        }
        function _(t) {
          return 45 === t ? (e.consume(t), I) : k(t);
        }
        function P(t) {
          return 47 === t ? (e.consume(t), (i = ""), T) : k(t);
        }
        function T(t) {
          if (62 === t) {
            const n = i.toLowerCase();
            return _t.includes(n) ? (e.consume(t), N) : k(t);
          }
          return je(t) && i.length < 8
            ? (e.consume(t), (i += String.fromCharCode(t)), T)
            : k(t);
        }
        function O(t) {
          return 93 === t ? (e.consume(t), I) : k(t);
        }
        function I(t) {
          return 62 === t
            ? (e.consume(t), N)
            : 45 === t && 2 === r
            ? (e.consume(t), I)
            : k(t);
        }
        function N(t) {
          return null === t || Qe(t)
            ? (e.exit("htmlFlowData"), L(t))
            : (e.consume(t), N);
        }
        function L(n) {
          return e.exit("htmlFlow"), t(n);
        }
      },
    },
    Tt = {
      partial: !0,
      tokenize: function (e, t, n) {
        return function (u) {
          return (
            e.enter("lineEnding"),
            e.consume(u),
            e.exit("lineEnding"),
            e.attempt(ut, t, n)
          );
        };
      },
    },
    Ot = {
      partial: !0,
      tokenize: function (e, t, n) {
        const u = this;
        return function (t) {
          if (Qe(t))
            return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), r;
          return n(t);
        };
        function r(e) {
          return u.parser.lazy[u.now().line] ? n(e) : t(e);
        }
      },
    };
  const It = {
      partial: !0,
      tokenize: function (e, t, n) {
        const u = this;
        return function (t) {
          if (null === t) return n(t);
          return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), r;
        };
        function r(e) {
          return u.parser.lazy[u.now().line] ? n(e) : t(e);
        }
      },
    },
    Nt = {
      concrete: !0,
      name: "codeFenced",
      tokenize: function (e, t, n) {
        const u = this,
          r = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = 0;
              return i;
              function i(t) {
                return (
                  e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a
                );
              }
              function a(t) {
                return (
                  e.enter("codeFencedFence"),
                  Xe(t)
                    ? Ze(
                        e,
                        s,
                        "linePrefix",
                        u.parser.constructs.disable.null.includes(
                          "codeIndented"
                        )
                          ? void 0
                          : 4
                      )(t)
                    : s(t)
                );
              }
              function s(t) {
                return t === o
                  ? (e.enter("codeFencedFenceSequence"), c(t))
                  : n(t);
              }
              function c(t) {
                return t === o
                  ? (r++, e.consume(t), c)
                  : r >= l
                  ? (e.exit("codeFencedFenceSequence"),
                    Xe(t) ? Ze(e, d, "whitespace")(t) : d(t))
                  : n(t);
              }
              function d(u) {
                return null === u || Qe(u)
                  ? (e.exit("codeFencedFence"), t(u))
                  : n(u);
              }
            },
          };
        let o,
          i = 0,
          l = 0;
        return function (t) {
          return (function (t) {
            const n = u.events[u.events.length - 1];
            return (
              (i =
                n && "linePrefix" === n[1].type
                  ? n[2].sliceSerialize(n[1], !0).length
                  : 0),
              (o = t),
              e.enter("codeFenced"),
              e.enter("codeFencedFence"),
              e.enter("codeFencedFenceSequence"),
              a(t)
            );
          })(t);
        };
        function a(t) {
          return t === o
            ? (l++, e.consume(t), a)
            : l < 3
            ? n(t)
            : (e.exit("codeFencedFenceSequence"),
              Xe(t) ? Ze(e, s, "whitespace")(t) : s(t));
        }
        function s(n) {
          return null === n || Qe(n)
            ? (e.exit("codeFencedFence"),
              u.interrupt ? t(n) : e.check(It, p, y)(n))
            : (e.enter("codeFencedFenceInfo"),
              e.enter("chunkString", { contentType: "string" }),
              c(n));
        }
        function c(t) {
          return null === t || Qe(t)
            ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), s(t))
            : Xe(t)
            ? (e.exit("chunkString"),
              e.exit("codeFencedFenceInfo"),
              Ze(e, d, "whitespace")(t))
            : 96 === t && t === o
            ? n(t)
            : (e.consume(t), c);
        }
        function d(t) {
          return null === t || Qe(t)
            ? s(t)
            : (e.enter("codeFencedFenceMeta"),
              e.enter("chunkString", { contentType: "string" }),
              f(t));
        }
        function f(t) {
          return null === t || Qe(t)
            ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), s(t))
            : 96 === t && t === o
            ? n(t)
            : (e.consume(t), f);
        }
        function p(t) {
          return e.attempt(r, y, h)(t);
        }
        function h(t) {
          return e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), D;
        }
        function D(t) {
          return i > 0 && Xe(t) ? Ze(e, m, "linePrefix", i + 1)(t) : m(t);
        }
        function m(t) {
          return null === t || Qe(t)
            ? e.check(It, p, y)(t)
            : (e.enter("codeFlowValue"), g(t));
        }
        function g(t) {
          return null === t || Qe(t)
            ? (e.exit("codeFlowValue"), m(t))
            : (e.consume(t), g);
        }
        function y(n) {
          return e.exit("codeFenced"), t(n);
        }
      },
    };
  const Lt = document.createElement("i");
  function Rt(e) {
    const t = "&" + e + ";";
    Lt.innerHTML = t;
    const n = Lt.textContent;
    return (59 !== n.charCodeAt(n.length - 1) || "semi" === e) && n !== t && n;
  }
  const zt = {
    name: "characterReference",
    tokenize: function (e, t, n) {
      const u = this;
      let r,
        o,
        i = 0;
      return function (t) {
        return (
          e.enter("characterReference"),
          e.enter("characterReferenceMarker"),
          e.consume(t),
          e.exit("characterReferenceMarker"),
          l
        );
      };
      function l(t) {
        return 35 === t
          ? (e.enter("characterReferenceMarkerNumeric"),
            e.consume(t),
            e.exit("characterReferenceMarkerNumeric"),
            a)
          : (e.enter("characterReferenceValue"), (r = 31), (o = Ue), s(t));
      }
      function a(t) {
        return 88 === t || 120 === t
          ? (e.enter("characterReferenceMarkerHexadecimal"),
            e.consume(t),
            e.exit("characterReferenceMarkerHexadecimal"),
            e.enter("characterReferenceValue"),
            (r = 6),
            (o = We),
            s)
          : (e.enter("characterReferenceValue"), (r = 7), (o = Ve), s(t));
      }
      function s(l) {
        if (59 === l && i) {
          const r = e.exit("characterReferenceValue");
          return o !== Ue || Rt(u.sliceSerialize(r))
            ? (e.enter("characterReferenceMarker"),
              e.consume(l),
              e.exit("characterReferenceMarker"),
              e.exit("characterReference"),
              t)
            : n(l);
        }
        return o(l) && i++ < r ? (e.consume(l), s) : n(l);
      }
    },
  };
  const Mt = {
    name: "characterEscape",
    tokenize: function (e, t, n) {
      return function (t) {
        return (
          e.enter("characterEscape"),
          e.enter("escapeMarker"),
          e.consume(t),
          e.exit("escapeMarker"),
          u
        );
      };
      function u(u) {
        return $e(u)
          ? (e.enter("characterEscapeValue"),
            e.consume(u),
            e.exit("characterEscapeValue"),
            e.exit("characterEscape"),
            t)
          : n(u);
      }
    },
  };
  const jt = {
    name: "lineEnding",
    tokenize: function (e, t) {
      return function (n) {
        return (
          e.enter("lineEnding"),
          e.consume(n),
          e.exit("lineEnding"),
          Ze(e, t, "linePrefix")
        );
      };
    },
  };
  function Ut(e, t, n) {
    const u = [];
    let r = -1;
    for (; ++r < e.length; ) {
      const o = e[r].resolveAll;
      o && !u.includes(o) && ((t = o(t, n)), u.push(o));
    }
    return t;
  }
  const Ht = {
      name: "labelEnd",
      resolveAll: function (e) {
        let t = -1;
        const n = [];
        for (; ++t < e.length; ) {
          const u = e[t][1];
          if (
            (n.push(e[t]),
            "labelImage" === u.type ||
              "labelLink" === u.type ||
              "labelEnd" === u.type)
          ) {
            const e = "labelImage" === u.type ? 4 : 2;
            (u.type = "data"), (t += e);
          }
        }
        e.length !== n.length && Pe(e, 0, e.length, n);
        return e;
      },
      resolveTo: function (e, t) {
        let n,
          u,
          r,
          o,
          i = e.length,
          l = 0;
        for (; i--; )
          if (((n = e[i][1]), u)) {
            if ("link" === n.type || ("labelLink" === n.type && n._inactive))
              break;
            "enter" === e[i][0] && "labelLink" === n.type && (n._inactive = !0);
          } else if (r) {
            if (
              "enter" === e[i][0] &&
              ("labelImage" === n.type || "labelLink" === n.type) &&
              !n._balanced &&
              ((u = i), "labelLink" !== n.type)
            ) {
              l = 2;
              break;
            }
          } else "labelEnd" === n.type && (r = i);
        const a = {
            type: "labelLink" === e[u][1].type ? "link" : "image",
            start: h({}, e[u][1].start),
            end: h({}, e[e.length - 1][1].end),
          },
          s = {
            type: "label",
            start: h({}, e[u][1].start),
            end: h({}, e[r][1].end),
          },
          c = {
            type: "labelText",
            start: h({}, e[u + l + 2][1].end),
            end: h({}, e[r - 2][1].start),
          };
        return (
          (o = [
            ["enter", a, t],
            ["enter", s, t],
          ]),
          (o = Te(o, e.slice(u + 1, u + l + 3))),
          (o = Te(o, [["enter", c, t]])),
          (o = Te(
            o,
            Ut(
              t.parser.constructs.insideSpan.null,
              e.slice(u + l + 4, r - 3),
              t
            )
          )),
          (o = Te(o, [["exit", c, t], e[r - 2], e[r - 1], ["exit", s, t]])),
          (o = Te(o, e.slice(r + 1))),
          (o = Te(o, [["exit", a, t]])),
          Pe(e, u, e.length, o),
          e
        );
      },
      tokenize: function (e, t, n) {
        const u = this;
        let r,
          o,
          i = u.events.length;
        for (; i--; )
          if (
            ("labelImage" === u.events[i][1].type ||
              "labelLink" === u.events[i][1].type) &&
            !u.events[i][1]._balanced
          ) {
            r = u.events[i][1];
            break;
          }
        return function (t) {
          if (!r) return n(t);
          if (r._inactive) return c(t);
          return (
            (o = u.parser.defined.includes(
              Et(u.sliceSerialize({ start: r.end, end: u.now() }))
            )),
            e.enter("labelEnd"),
            e.enter("labelMarker"),
            e.consume(t),
            e.exit("labelMarker"),
            e.exit("labelEnd"),
            l
          );
        };
        function l(t) {
          return 40 === t
            ? e.attempt(qt, s, o ? s : c)(t)
            : 91 === t
            ? e.attempt(Vt, s, o ? a : c)(t)
            : o
            ? s(t)
            : c(t);
        }
        function a(t) {
          return e.attempt(Wt, s, c)(t);
        }
        function s(e) {
          return t(e);
        }
        function c(e) {
          return (r._balanced = !0), n(e);
        }
      },
    },
    qt = {
      tokenize: function (e, t, n) {
        return function (t) {
          return (
            e.enter("resource"),
            e.enter("resourceMarker"),
            e.consume(t),
            e.exit("resourceMarker"),
            u
          );
        };
        function u(t) {
          return Ke(t) ? Ct(e, r)(t) : r(t);
        }
        function r(t) {
          return 41 === t
            ? s(t)
            : yt(
                e,
                o,
                i,
                "resourceDestination",
                "resourceDestinationLiteral",
                "resourceDestinationLiteralMarker",
                "resourceDestinationRaw",
                "resourceDestinationString",
                32
              )(t);
        }
        function o(t) {
          return Ke(t) ? Ct(e, l)(t) : s(t);
        }
        function i(e) {
          return n(e);
        }
        function l(t) {
          return 34 === t || 39 === t || 40 === t
            ? Ft(
                e,
                a,
                n,
                "resourceTitle",
                "resourceTitleMarker",
                "resourceTitleString"
              )(t)
            : s(t);
        }
        function a(t) {
          return Ke(t) ? Ct(e, s)(t) : s(t);
        }
        function s(u) {
          return 41 === u
            ? (e.enter("resourceMarker"),
              e.consume(u),
              e.exit("resourceMarker"),
              e.exit("resource"),
              t)
            : n(u);
        }
      },
    },
    Vt = {
      tokenize: function (e, t, n) {
        const u = this;
        return function (t) {
          return vt.call(
            u,
            e,
            r,
            o,
            "reference",
            "referenceMarker",
            "referenceString"
          )(t);
        };
        function r(e) {
          return u.parser.defined.includes(
            Et(u.sliceSerialize(u.events[u.events.length - 1][1]).slice(1, -1))
          )
            ? t(e)
            : n(e);
        }
        function o(e) {
          return n(e);
        }
      },
    },
    Wt = {
      tokenize: function (e, t, n) {
        return function (t) {
          return (
            e.enter("reference"),
            e.enter("referenceMarker"),
            e.consume(t),
            e.exit("referenceMarker"),
            u
          );
        };
        function u(u) {
          return 93 === u
            ? (e.enter("referenceMarker"),
              e.consume(u),
              e.exit("referenceMarker"),
              e.exit("reference"),
              t)
            : n(u);
        }
      },
    };
  const $t = {
    name: "labelStartImage",
    resolveAll: Ht.resolveAll,
    tokenize: function (e, t, n) {
      const u = this;
      return function (t) {
        return (
          e.enter("labelImage"),
          e.enter("labelImageMarker"),
          e.consume(t),
          e.exit("labelImageMarker"),
          r
        );
      };
      function r(t) {
        return 91 === t
          ? (e.enter("labelMarker"),
            e.consume(t),
            e.exit("labelMarker"),
            e.exit("labelImage"),
            o)
          : n(t);
      }
      function o(e) {
        return 94 === e && "_hiddenFootnoteSupport" in u.parser.constructs
          ? n(e)
          : t(e);
      }
    },
  };
  function Qt(e) {
    return null === e || Ke(e) || Je(e) ? 1 : Ye(e) ? 2 : void 0;
  }
  const Kt = {
    name: "attention",
    resolveAll: function (e, t) {
      let n,
        u,
        r,
        o,
        i,
        l,
        a,
        s,
        c = -1;
      for (; ++c < e.length; )
        if (
          "enter" === e[c][0] &&
          "attentionSequence" === e[c][1].type &&
          e[c][1]._close
        )
          for (n = c; n--; )
            if (
              "exit" === e[n][0] &&
              "attentionSequence" === e[n][1].type &&
              e[n][1]._open &&
              t.sliceSerialize(e[n][1]).charCodeAt(0) ===
                t.sliceSerialize(e[c][1]).charCodeAt(0)
            ) {
              if (
                (e[n][1]._close || e[c][1]._open) &&
                (e[c][1].end.offset - e[c][1].start.offset) % 3 &&
                !(
                  (e[n][1].end.offset -
                    e[n][1].start.offset +
                    e[c][1].end.offset -
                    e[c][1].start.offset) %
                  3
                )
              )
                continue;
              l =
                e[n][1].end.offset - e[n][1].start.offset > 1 &&
                e[c][1].end.offset - e[c][1].start.offset > 1
                  ? 2
                  : 1;
              const d = h({}, e[n][1].end),
                f = h({}, e[c][1].start);
              Xt(d, -l),
                Xt(f, l),
                (o = {
                  type: l > 1 ? "strongSequence" : "emphasisSequence",
                  start: d,
                  end: h({}, e[n][1].end),
                }),
                (i = {
                  type: l > 1 ? "strongSequence" : "emphasisSequence",
                  start: h({}, e[c][1].start),
                  end: f,
                }),
                (r = {
                  type: l > 1 ? "strongText" : "emphasisText",
                  start: h({}, e[n][1].end),
                  end: h({}, e[c][1].start),
                }),
                (u = {
                  type: l > 1 ? "strong" : "emphasis",
                  start: h({}, o.start),
                  end: h({}, i.end),
                }),
                (e[n][1].end = h({}, o.start)),
                (e[c][1].start = h({}, i.end)),
                (a = []),
                e[n][1].end.offset - e[n][1].start.offset &&
                  (a = Te(a, [
                    ["enter", e[n][1], t],
                    ["exit", e[n][1], t],
                  ])),
                (a = Te(a, [
                  ["enter", u, t],
                  ["enter", o, t],
                  ["exit", o, t],
                  ["enter", r, t],
                ])),
                (a = Te(
                  a,
                  Ut(t.parser.constructs.insideSpan.null, e.slice(n + 1, c), t)
                )),
                (a = Te(a, [
                  ["exit", r, t],
                  ["enter", i, t],
                  ["exit", i, t],
                  ["exit", u, t],
                ])),
                e[c][1].end.offset - e[c][1].start.offset
                  ? ((s = 2),
                    (a = Te(a, [
                      ["enter", e[c][1], t],
                      ["exit", e[c][1], t],
                    ])))
                  : (s = 0),
                Pe(e, n - 1, c - n + 3, a),
                (c = n + a.length - s - 2);
              break;
            }
      c = -1;
      for (; ++c < e.length; )
        "attentionSequence" === e[c][1].type && (e[c][1].type = "data");
      return e;
    },
    tokenize: function (e, t) {
      const n = this.parser.constructs.attentionMarkers.null,
        u = this.previous,
        r = Qt(u);
      let o;
      return function (t) {
        return (o = t), e.enter("attentionSequence"), i(t);
      };
      function i(l) {
        if (l === o) return e.consume(l), i;
        const a = e.exit("attentionSequence"),
          s = Qt(l),
          c = !s || (2 === s && r) || n.includes(l),
          d = !r || (2 === r && s) || n.includes(u);
        return (
          (a._open = Boolean(42 === o ? c : c && (r || !d))),
          (a._close = Boolean(42 === o ? d : d && (s || !c))),
          t(l)
        );
      }
    },
  };
  function Xt(e, t) {
    (e.column += t), (e.offset += t), (e._bufferIndex += t);
  }
  const Yt = {
    name: "autolink",
    tokenize: function (e, t, n) {
      let u = 0;
      return function (t) {
        return (
          e.enter("autolink"),
          e.enter("autolinkMarker"),
          e.consume(t),
          e.exit("autolinkMarker"),
          e.enter("autolinkProtocol"),
          r
        );
      };
      function r(t) {
        return je(t) ? (e.consume(t), o) : 64 === t ? n(t) : a(t);
      }
      function o(e) {
        return 43 === e || 45 === e || 46 === e || Ue(e)
          ? ((u = 1), i(e))
          : a(e);
      }
      function i(t) {
        return 58 === t
          ? (e.consume(t), (u = 0), l)
          : (43 === t || 45 === t || 46 === t || Ue(t)) && u++ < 32
          ? (e.consume(t), i)
          : ((u = 0), a(t));
      }
      function l(u) {
        return 62 === u
          ? (e.exit("autolinkProtocol"),
            e.enter("autolinkMarker"),
            e.consume(u),
            e.exit("autolinkMarker"),
            e.exit("autolink"),
            t)
          : null === u || 32 === u || 60 === u || qe(u)
          ? n(u)
          : (e.consume(u), l);
      }
      function a(t) {
        return 64 === t ? (e.consume(t), s) : He(t) ? (e.consume(t), a) : n(t);
      }
      function s(e) {
        return Ue(e) ? c(e) : n(e);
      }
      function c(n) {
        return 46 === n
          ? (e.consume(n), (u = 0), s)
          : 62 === n
          ? ((e.exit("autolinkProtocol").type = "autolinkEmail"),
            e.enter("autolinkMarker"),
            e.consume(n),
            e.exit("autolinkMarker"),
            e.exit("autolink"),
            t)
          : d(n);
      }
      function d(t) {
        if ((45 === t || Ue(t)) && u++ < 63) {
          const n = 45 === t ? d : c;
          return e.consume(t), n;
        }
        return n(t);
      }
    },
  };
  const Jt = {
    name: "htmlText",
    tokenize: function (e, t, n) {
      const u = this;
      let r, o, i;
      return function (t) {
        return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), l;
      };
      function l(t) {
        return 33 === t
          ? (e.consume(t), a)
          : 47 === t
          ? (e.consume(t), F)
          : 63 === t
          ? (e.consume(t), y)
          : je(t)
          ? (e.consume(t), b)
          : n(t);
      }
      function a(t) {
        return 45 === t
          ? (e.consume(t), s)
          : 91 === t
          ? (e.consume(t), (o = 0), p)
          : je(t)
          ? (e.consume(t), g)
          : n(t);
      }
      function s(t) {
        return 45 === t ? (e.consume(t), f) : n(t);
      }
      function c(t) {
        return null === t
          ? n(t)
          : 45 === t
          ? (e.consume(t), d)
          : Qe(t)
          ? ((i = c), T(t))
          : (e.consume(t), c);
      }
      function d(t) {
        return 45 === t ? (e.consume(t), f) : c(t);
      }
      function f(e) {
        return 62 === e ? P(e) : 45 === e ? d(e) : c(e);
      }
      function p(t) {
        const u = "CDATA[";
        return t === u.charCodeAt(o++) ? (e.consume(t), 6 === o ? h : p) : n(t);
      }
      function h(t) {
        return null === t
          ? n(t)
          : 93 === t
          ? (e.consume(t), D)
          : Qe(t)
          ? ((i = h), T(t))
          : (e.consume(t), h);
      }
      function D(t) {
        return 93 === t ? (e.consume(t), m) : h(t);
      }
      function m(t) {
        return 62 === t ? P(t) : 93 === t ? (e.consume(t), m) : h(t);
      }
      function g(t) {
        return null === t || 62 === t
          ? P(t)
          : Qe(t)
          ? ((i = g), T(t))
          : (e.consume(t), g);
      }
      function y(t) {
        return null === t
          ? n(t)
          : 63 === t
          ? (e.consume(t), v)
          : Qe(t)
          ? ((i = y), T(t))
          : (e.consume(t), y);
      }
      function v(e) {
        return 62 === e ? P(e) : y(e);
      }
      function F(t) {
        return je(t) ? (e.consume(t), C) : n(t);
      }
      function C(t) {
        return 45 === t || Ue(t) ? (e.consume(t), C) : E(t);
      }
      function E(t) {
        return Qe(t) ? ((i = E), T(t)) : Xe(t) ? (e.consume(t), E) : P(t);
      }
      function b(t) {
        return 45 === t || Ue(t)
          ? (e.consume(t), b)
          : 47 === t || 62 === t || Ke(t)
          ? A(t)
          : n(t);
      }
      function A(t) {
        return 47 === t
          ? (e.consume(t), P)
          : 58 === t || 95 === t || je(t)
          ? (e.consume(t), w)
          : Qe(t)
          ? ((i = A), T(t))
          : Xe(t)
          ? (e.consume(t), A)
          : P(t);
      }
      function w(t) {
        return 45 === t || 46 === t || 58 === t || 95 === t || Ue(t)
          ? (e.consume(t), w)
          : k(t);
      }
      function k(t) {
        return 61 === t
          ? (e.consume(t), x)
          : Qe(t)
          ? ((i = k), T(t))
          : Xe(t)
          ? (e.consume(t), k)
          : A(t);
      }
      function x(t) {
        return null === t || 60 === t || 61 === t || 62 === t || 96 === t
          ? n(t)
          : 34 === t || 39 === t
          ? (e.consume(t), (r = t), S)
          : Qe(t)
          ? ((i = x), T(t))
          : Xe(t)
          ? (e.consume(t), x)
          : (e.consume(t), B);
      }
      function S(t) {
        return t === r
          ? (e.consume(t), (r = void 0), _)
          : null === t
          ? n(t)
          : Qe(t)
          ? ((i = S), T(t))
          : (e.consume(t), S);
      }
      function B(t) {
        return null === t ||
          34 === t ||
          39 === t ||
          60 === t ||
          61 === t ||
          96 === t
          ? n(t)
          : 47 === t || 62 === t || Ke(t)
          ? A(t)
          : (e.consume(t), B);
      }
      function _(e) {
        return 47 === e || 62 === e || Ke(e) ? A(e) : n(e);
      }
      function P(u) {
        return 62 === u
          ? (e.consume(u), e.exit("htmlTextData"), e.exit("htmlText"), t)
          : n(u);
      }
      function T(t) {
        return (
          e.exit("htmlTextData"),
          e.enter("lineEnding"),
          e.consume(t),
          e.exit("lineEnding"),
          O
        );
      }
      function O(t) {
        return Xe(t)
          ? Ze(
              e,
              I,
              "linePrefix",
              u.parser.constructs.disable.null.includes("codeIndented")
                ? void 0
                : 4
            )(t)
          : I(t);
      }
      function I(t) {
        return e.enter("htmlTextData"), i(t);
      }
    },
  };
  const Gt = {
    name: "labelStartLink",
    resolveAll: Ht.resolveAll,
    tokenize: function (e, t, n) {
      const u = this;
      return function (t) {
        return (
          e.enter("labelLink"),
          e.enter("labelMarker"),
          e.consume(t),
          e.exit("labelMarker"),
          e.exit("labelLink"),
          r
        );
      };
      function r(e) {
        return 94 === e && "_hiddenFootnoteSupport" in u.parser.constructs
          ? n(e)
          : t(e);
      }
    },
  };
  const Zt = {
    name: "hardBreakEscape",
    tokenize: function (e, t, n) {
      return function (t) {
        return e.enter("hardBreakEscape"), e.consume(t), u;
      };
      function u(u) {
        return Qe(u) ? (e.exit("hardBreakEscape"), t(u)) : n(u);
      }
    },
  };
  const en = {
    name: "codeText",
    previous: function (e) {
      return (
        96 !== e ||
        "characterEscape" === this.events[this.events.length - 1][1].type
      );
    },
    resolve: function (e) {
      let t,
        n,
        u = e.length - 4,
        r = 3;
      if (
        ("lineEnding" === e[r][1].type || "space" === e[r][1].type) &&
        ("lineEnding" === e[u][1].type || "space" === e[u][1].type)
      )
        for (t = r; ++t < u; )
          if ("codeTextData" === e[t][1].type) {
            (e[r][1].type = "codeTextPadding"),
              (e[u][1].type = "codeTextPadding"),
              (r += 2),
              (u -= 2);
            break;
          }
      (t = r - 1), u++;
      for (; ++t <= u; )
        void 0 === n
          ? t !== u && "lineEnding" !== e[t][1].type && (n = t)
          : (t !== u && "lineEnding" !== e[t][1].type) ||
            ((e[n][1].type = "codeTextData"),
            t !== n + 2 &&
              ((e[n][1].end = e[t - 1][1].end),
              e.splice(n + 2, t - n - 2),
              (u -= t - n - 2),
              (t = n + 2)),
            (n = void 0));
      return e;
    },
    tokenize: function (e, t, n) {
      let u,
        r,
        o = 0;
      return function (t) {
        return e.enter("codeText"), e.enter("codeTextSequence"), i(t);
      };
      function i(t) {
        return 96 === t
          ? (e.consume(t), o++, i)
          : (e.exit("codeTextSequence"), l(t));
      }
      function l(t) {
        return null === t
          ? n(t)
          : 32 === t
          ? (e.enter("space"), e.consume(t), e.exit("space"), l)
          : 96 === t
          ? ((r = e.enter("codeTextSequence")), (u = 0), s(t))
          : Qe(t)
          ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), l)
          : (e.enter("codeTextData"), a(t));
      }
      function a(t) {
        return null === t || 32 === t || 96 === t || Qe(t)
          ? (e.exit("codeTextData"), l(t))
          : (e.consume(t), a);
      }
      function s(n) {
        return 96 === n
          ? (e.consume(n), u++, s)
          : u === o
          ? (e.exit("codeTextSequence"), e.exit("codeText"), t(n))
          : ((r.type = "codeTextData"), a(n));
      }
    },
  };
  const tn = {
      42: ht,
      43: ht,
      45: ht,
      48: ht,
      49: ht,
      50: ht,
      51: ht,
      52: ht,
      53: ht,
      54: ht,
      55: ht,
      56: ht,
      57: ht,
      62: gt,
    },
    nn = { 91: bt },
    un = { [-2]: wt, [-1]: wt, 32: wt },
    rn = {
      35: xt,
      42: pt,
      45: [St, pt],
      60: Pt,
      61: St,
      95: pt,
      96: Nt,
      126: Nt,
    },
    on = { 38: zt, 92: Mt },
    ln = {
      [-5]: jt,
      [-4]: jt,
      [-3]: jt,
      33: $t,
      38: zt,
      42: Kt,
      60: [Yt, Jt],
      91: Gt,
      92: [Zt, Mt],
      93: Ht,
      95: Kt,
      96: en,
    },
    an = { null: [Kt, lt] },
    sn = { null: [42, 95] },
    cn = { null: [] };
  function dn(e, t, n) {
    let u = {
      _bufferIndex: -1,
      _index: 0,
      line: (n && n.line) || 1,
      column: (n && n.column) || 1,
      offset: (n && n.offset) || 0,
    };
    const r = {},
      o = [];
    let i = [],
      l = [],
      a = !0;
    const s = {
        attempt: y(function (e, t) {
          v(e, t.from);
        }),
        check: y(g),
        consume: function (e) {
          Qe(e)
            ? (u.line++, (u.column = 1), (u.offset += -3 === e ? 2 : 1), F())
            : -1 !== e && (u.column++, u.offset++);
          u._bufferIndex < 0
            ? u._index++
            : (u._bufferIndex++,
              u._bufferIndex === i[u._index].length &&
                ((u._bufferIndex = -1), u._index++));
          (c.previous = e), (a = !0);
        },
        enter: function (e, t) {
          const n = t || {};
          return (
            (n.type = e),
            (n.start = h()),
            c.events.push(["enter", n, c]),
            l.push(n),
            n
          );
        },
        exit: function (e) {
          const t = l.pop();
          return (t.end = h()), c.events.push(["exit", t, c]), t;
        },
        interrupt: y(g, { interrupt: !0 }),
      },
      c = {
        code: null,
        containerState: {},
        defineSkip: function (e) {
          (r[e.line] = e.column), F();
        },
        events: [],
        now: h,
        parser: e,
        previous: null,
        sliceSerialize: function (e, t) {
          return (function (e, t) {
            let n = -1;
            const u = [];
            let r;
            for (; ++n < e.length; ) {
              const o = e[n];
              let i;
              if ("string" === typeof o) i = o;
              else
                switch (o) {
                  case -5:
                    i = "\r";
                    break;
                  case -4:
                    i = "\n";
                    break;
                  case -3:
                    i = "\r\n";
                    break;
                  case -2:
                    i = t ? " " : "\t";
                    break;
                  case -1:
                    if (!t && r) continue;
                    i = " ";
                    break;
                  default:
                    i = String.fromCharCode(o);
                }
              (r = -2 === o), u.push(i);
            }
            return u.join("");
          })(p(e), t);
        },
        sliceStream: p,
        write: function (e) {
          if (((i = Te(i, e)), D(), null !== i[i.length - 1])) return [];
          return v(t, 0), (c.events = Ut(o, c.events, c)), c.events;
        },
      };
    let d,
      f = t.tokenize.call(c, s);
    return t.resolveAll && o.push(t), c;
    function p(e) {
      return (function (e, t) {
        const n = t.start._index,
          u = t.start._bufferIndex,
          r = t.end._index,
          o = t.end._bufferIndex;
        let i;
        if (n === r) i = [e[n].slice(u, o)];
        else {
          if (((i = e.slice(n, r)), u > -1)) {
            const e = i[0];
            "string" === typeof e ? (i[0] = e.slice(u)) : i.shift();
          }
          o > 0 && i.push(e[r].slice(0, o));
        }
        return i;
      })(i, e);
    }
    function h() {
      const { _bufferIndex: e, _index: t, line: n, column: r, offset: o } = u;
      return { _bufferIndex: e, _index: t, line: n, column: r, offset: o };
    }
    function D() {
      let e;
      for (; u._index < i.length; ) {
        const t = i[u._index];
        if ("string" === typeof t)
          for (
            e = u._index, u._bufferIndex < 0 && (u._bufferIndex = 0);
            u._index === e && u._bufferIndex < t.length;

          )
            m(t.charCodeAt(u._bufferIndex));
        else m(t);
      }
    }
    function m(e) {
      (a = void 0), (d = e), (f = f(e));
    }
    function g(e, t) {
      t.restore();
    }
    function y(e, t) {
      return function (n, r, o) {
        let i, d, f, p;
        return Array.isArray(n)
          ? D(n)
          : "tokenize" in n
          ? D([n])
          : (function (e) {
              return t;
              function t(t) {
                const n = null !== t && e[t],
                  u = null !== t && e.null;
                return D([
                  ...(Array.isArray(n) ? n : n ? [n] : []),
                  ...(Array.isArray(u) ? u : u ? [u] : []),
                ])(t);
              }
            })(n);
        function D(e) {
          return (i = e), (d = 0), 0 === e.length ? o : m(e[d]);
        }
        function m(e) {
          return function (n) {
            (p = (function () {
              const e = h(),
                t = c.previous,
                n = c.currentConstruct,
                r = c.events.length,
                o = Array.from(l);
              return { from: r, restore: i };
              function i() {
                (u = e),
                  (c.previous = t),
                  (c.currentConstruct = n),
                  (c.events.length = r),
                  (l = o),
                  F();
              }
            })()),
              (f = e),
              e.partial || (c.currentConstruct = e);
            if (e.name && c.parser.constructs.disable.null.includes(e.name))
              return y(n);
            return e.tokenize.call(
              t ? Object.assign(Object.create(c), t) : c,
              s,
              g,
              y
            )(n);
          };
        }
        function g(t) {
          return (a = !0), e(f, p), r;
        }
        function y(e) {
          return (a = !0), p.restore(), ++d < i.length ? m(i[d]) : o;
        }
      };
    }
    function v(e, t) {
      e.resolveAll && !o.includes(e) && o.push(e),
        e.resolve &&
          Pe(c.events, t, c.events.length - t, e.resolve(c.events.slice(t), c)),
        e.resolveTo && (c.events = e.resolveTo(c.events, c));
    }
    function F() {
      u.line in r &&
        u.column < 2 &&
        ((u.column = r[u.line]), (u.offset += r[u.line] - 1));
    }
  }
  function fn(e) {
    const t = (function (e) {
        const t = {};
        let n = -1;
        for (; ++n < e.length; ) ze(t, e[n]);
        return t;
      })([r, ...((e || {}).extensions || [])]),
      n = {
        constructs: t,
        content: u(et),
        defined: [],
        document: u(tt),
        flow: u(it),
        lazy: {},
        string: u(at),
        text: u(st),
      };
    return n;
    function u(e) {
      return function (t) {
        return dn(n, e, t);
      };
    }
  }
  const pn = /[\0\t\n\r]/g;
  function hn(e, t) {
    const n = Number.parseInt(e, t);
    return n < 9 ||
      11 === n ||
      (n > 13 && n < 32) ||
      (n > 126 && n < 160) ||
      (n > 55295 && n < 57344) ||
      (n > 64975 && n < 65008) ||
      65535 === (65535 & n) ||
      65534 === (65535 & n) ||
      n > 1114111
      ? "\ufffd"
      : String.fromCodePoint(n);
  }
  const Dn =
    /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
  function mn(e, t, n) {
    if (t) return t;
    if (35 === n.charCodeAt(0)) {
      const e = n.charCodeAt(1),
        t = 120 === e || 88 === e;
      return hn(n.slice(t ? 2 : 1), t ? 16 : 10);
    }
    return Rt(n) || e;
  }
  const gn = {}.hasOwnProperty;
  function yn(e, t, n) {
    return (
      "string" !== typeof t && ((n = t), (t = void 0)),
      (function (e) {
        const t = {
          transforms: [],
          canContainEols: [
            "emphasis",
            "fragment",
            "heading",
            "paragraph",
            "strong",
          ],
          enter: {
            autolink: o(te),
            autolinkProtocol: w,
            autolinkEmail: w,
            atxHeading: o(J),
            blockQuote: o($),
            characterEscape: w,
            characterReference: w,
            codeFenced: o(Q),
            codeFencedFenceInfo: i,
            codeFencedFenceMeta: i,
            codeIndented: o(Q, i),
            codeText: o(K, i),
            codeTextData: w,
            data: w,
            codeFlowValue: w,
            definition: o(X),
            definitionDestinationString: i,
            definitionLabelString: i,
            definitionTitleString: i,
            emphasis: o(Y),
            hardBreakEscape: o(G),
            hardBreakTrailing: o(G),
            htmlFlow: o(Z, i),
            htmlFlowData: w,
            htmlText: o(Z, i),
            htmlTextData: w,
            image: o(ee),
            label: i,
            link: o(te),
            listItem: o(ue),
            listItemValue: f,
            listOrdered: o(ne, d),
            listUnordered: o(ne),
            paragraph: o(re),
            reference: M,
            referenceString: i,
            resourceDestinationString: i,
            resourceTitleString: i,
            setextHeading: o(J),
            strong: o(oe),
            thematicBreak: o(ae),
          },
          exit: {
            atxHeading: a(),
            atxHeadingSequence: C,
            autolink: a(),
            autolinkEmail: W,
            autolinkProtocol: V,
            blockQuote: a(),
            characterEscapeValue: k,
            characterReferenceMarkerHexadecimal: U,
            characterReferenceMarkerNumeric: U,
            characterReferenceValue: H,
            characterReference: q,
            codeFenced: a(m),
            codeFencedFence: D,
            codeFencedFenceInfo: p,
            codeFencedFenceMeta: h,
            codeFlowValue: k,
            codeIndented: a(g),
            codeText: a(P),
            codeTextData: k,
            data: k,
            definition: a(),
            definitionDestinationString: F,
            definitionLabelString: y,
            definitionTitleString: v,
            emphasis: a(),
            hardBreakEscape: a(S),
            hardBreakTrailing: a(S),
            htmlFlow: a(B),
            htmlFlowData: k,
            htmlText: a(_),
            htmlTextData: k,
            image: a(O),
            label: N,
            labelText: I,
            lineEnding: x,
            link: a(T),
            listItem: a(),
            listOrdered: a(),
            listUnordered: a(),
            paragraph: a(),
            referenceString: j,
            resourceDestinationString: L,
            resourceTitleString: R,
            resource: z,
            setextHeading: a(A),
            setextHeadingLineSequence: b,
            setextHeadingText: E,
            strong: a(),
            thematicBreak: a(),
          },
        };
        Fn(t, (e || {}).mdastExtensions || []);
        const n = {};
        return u;
        function u(e) {
          let u = { type: "root", children: [] };
          const o = {
              stack: [u],
              tokenStack: [],
              config: t,
              enter: l,
              exit: s,
              buffer: i,
              resume: c,
              data: n,
            },
            a = [];
          let d = -1;
          for (; ++d < e.length; )
            if (
              "listOrdered" === e[d][1].type ||
              "listUnordered" === e[d][1].type
            )
              if ("enter" === e[d][0]) a.push(d);
              else {
                d = r(e, a.pop(), d);
              }
          for (d = -1; ++d < e.length; ) {
            const n = t[e[d][0]];
            gn.call(n, e[d][1].type) &&
              n[e[d][1].type].call(
                Object.assign({ sliceSerialize: e[d][2].sliceSerialize }, o),
                e[d][1]
              );
          }
          if (o.tokenStack.length > 0) {
            const e = o.tokenStack[o.tokenStack.length - 1];
            (e[1] || En).call(o, void 0, e[0]);
          }
          for (
            u.position = {
              start: vn(
                e.length > 0 ? e[0][1].start : { line: 1, column: 1, offset: 0 }
              ),
              end: vn(
                e.length > 0
                  ? e[e.length - 2][1].end
                  : { line: 1, column: 1, offset: 0 }
              ),
            },
              d = -1;
            ++d < t.transforms.length;

          )
            u = t.transforms[d](u) || u;
          return u;
        }
        function r(e, t, n) {
          let u,
            r,
            o,
            i,
            l = t - 1,
            a = -1,
            s = !1;
          for (; ++l <= n; ) {
            const t = e[l];
            switch (t[1].type) {
              case "listUnordered":
              case "listOrdered":
              case "blockQuote":
                "enter" === t[0] ? a++ : a--, (i = void 0);
                break;
              case "lineEndingBlank":
                "enter" === t[0] &&
                  (!u || i || a || o || (o = l), (i = void 0));
                break;
              case "linePrefix":
              case "listItemValue":
              case "listItemMarker":
              case "listItemPrefix":
              case "listItemPrefixWhitespace":
                break;
              default:
                i = void 0;
            }
            if (
              (!a && "enter" === t[0] && "listItemPrefix" === t[1].type) ||
              (-1 === a &&
                "exit" === t[0] &&
                ("listUnordered" === t[1].type || "listOrdered" === t[1].type))
            ) {
              if (u) {
                let i = l;
                for (r = void 0; i--; ) {
                  const t = e[i];
                  if (
                    "lineEnding" === t[1].type ||
                    "lineEndingBlank" === t[1].type
                  ) {
                    if ("exit" === t[0]) continue;
                    r && ((e[r][1].type = "lineEndingBlank"), (s = !0)),
                      (t[1].type = "lineEnding"),
                      (r = i);
                  } else if (
                    "linePrefix" !== t[1].type &&
                    "blockQuotePrefix" !== t[1].type &&
                    "blockQuotePrefixWhitespace" !== t[1].type &&
                    "blockQuoteMarker" !== t[1].type &&
                    "listItemIndent" !== t[1].type
                  )
                    break;
                }
                o && (!r || o < r) && (u._spread = !0),
                  (u.end = Object.assign({}, r ? e[r][1].start : t[1].end)),
                  e.splice(r || l, 0, ["exit", u, t[2]]),
                  l++,
                  n++;
              }
              if ("listItemPrefix" === t[1].type) {
                const r = {
                  type: "listItem",
                  _spread: !1,
                  start: Object.assign({}, t[1].start),
                  end: void 0,
                };
                (u = r),
                  e.splice(l, 0, ["enter", r, t[2]]),
                  l++,
                  n++,
                  (o = void 0),
                  (i = !0);
              }
            }
          }
          return (e[t][1]._spread = s), n;
        }
        function o(e, t) {
          return n;
          function n(n) {
            l.call(this, e(n), n), t && t.call(this, n);
          }
        }
        function i() {
          this.stack.push({ type: "fragment", children: [] });
        }
        function l(e, t, n) {
          this.stack[this.stack.length - 1].children.push(e),
            this.stack.push(e),
            this.tokenStack.push([t, n || void 0]),
            (e.position = { start: vn(t.start), end: void 0 });
        }
        function a(e) {
          return t;
          function t(t) {
            e && e.call(this, t), s.call(this, t);
          }
        }
        function s(e, t) {
          const n = this.stack.pop(),
            u = this.tokenStack.pop();
          if (!u)
            throw new Error(
              "Cannot close `" +
                e.type +
                "` (" +
                ie({ start: e.start, end: e.end }) +
                "): it\u2019s not open"
            );
          if (u[0].type !== e.type)
            if (t) t.call(this, e, u[0]);
            else {
              (u[1] || En).call(this, e, u[0]);
            }
          n.position.end = vn(e.end);
        }
        function c() {
          return (function (e, t) {
            const n = t || Se;
            return Be(
              e,
              "boolean" !== typeof n.includeImageAlt || n.includeImageAlt,
              "boolean" !== typeof n.includeHtml || n.includeHtml
            );
          })(this.stack.pop());
        }
        function d() {
          this.data.expectingFirstListItemValue = !0;
        }
        function f(e) {
          if (this.data.expectingFirstListItemValue) {
            (this.stack[this.stack.length - 2].start = Number.parseInt(
              this.sliceSerialize(e),
              10
            )),
              (this.data.expectingFirstListItemValue = void 0);
          }
        }
        function p() {
          const e = this.resume();
          this.stack[this.stack.length - 1].lang = e;
        }
        function h() {
          const e = this.resume();
          this.stack[this.stack.length - 1].meta = e;
        }
        function D() {
          this.data.flowCodeInside ||
            (this.buffer(), (this.data.flowCodeInside = !0));
        }
        function m() {
          const e = this.resume();
          (this.stack[this.stack.length - 1].value = e.replace(
            /^(\r?\n|\r)|(\r?\n|\r)$/g,
            ""
          )),
            (this.data.flowCodeInside = void 0);
        }
        function g() {
          const e = this.resume();
          this.stack[this.stack.length - 1].value = e.replace(
            /(\r?\n|\r)$/g,
            ""
          );
        }
        function y(e) {
          const t = this.resume(),
            n = this.stack[this.stack.length - 1];
          (n.label = t),
            (n.identifier = Et(this.sliceSerialize(e)).toLowerCase());
        }
        function v() {
          const e = this.resume();
          this.stack[this.stack.length - 1].title = e;
        }
        function F() {
          const e = this.resume();
          this.stack[this.stack.length - 1].url = e;
        }
        function C(e) {
          const t = this.stack[this.stack.length - 1];
          if (!t.depth) {
            const n = this.sliceSerialize(e).length;
            t.depth = n;
          }
        }
        function E() {
          this.data.setextHeadingSlurpLineEnding = !0;
        }
        function b(e) {
          this.stack[this.stack.length - 1].depth =
            61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2;
        }
        function A() {
          this.data.setextHeadingSlurpLineEnding = void 0;
        }
        function w(e) {
          const t = this.stack[this.stack.length - 1].children;
          let n = t[t.length - 1];
          (n && "text" === n.type) ||
            ((n = le()),
            (n.position = { start: vn(e.start), end: void 0 }),
            t.push(n)),
            this.stack.push(n);
        }
        function k(e) {
          const t = this.stack.pop();
          (t.value += this.sliceSerialize(e)), (t.position.end = vn(e.end));
        }
        function x(e) {
          const n = this.stack[this.stack.length - 1];
          if (this.data.atHardBreak) {
            return (
              (n.children[n.children.length - 1].position.end = vn(e.end)),
              void (this.data.atHardBreak = void 0)
            );
          }
          !this.data.setextHeadingSlurpLineEnding &&
            t.canContainEols.includes(n.type) &&
            (w.call(this, e), k.call(this, e));
        }
        function S() {
          this.data.atHardBreak = !0;
        }
        function B() {
          const e = this.resume();
          this.stack[this.stack.length - 1].value = e;
        }
        function _() {
          const e = this.resume();
          this.stack[this.stack.length - 1].value = e;
        }
        function P() {
          const e = this.resume();
          this.stack[this.stack.length - 1].value = e;
        }
        function T() {
          const e = this.stack[this.stack.length - 1];
          if (this.data.inReference) {
            const t = this.data.referenceType || "shortcut";
            (e.type += "Reference"),
              (e.referenceType = t),
              delete e.url,
              delete e.title;
          } else delete e.identifier, delete e.label;
          this.data.referenceType = void 0;
        }
        function O() {
          const e = this.stack[this.stack.length - 1];
          if (this.data.inReference) {
            const t = this.data.referenceType || "shortcut";
            (e.type += "Reference"),
              (e.referenceType = t),
              delete e.url,
              delete e.title;
          } else delete e.identifier, delete e.label;
          this.data.referenceType = void 0;
        }
        function I(e) {
          const t = this.sliceSerialize(e),
            n = this.stack[this.stack.length - 2];
          (n.label = (function (e) {
            return e.replace(Dn, mn);
          })(t)),
            (n.identifier = Et(t).toLowerCase());
        }
        function N() {
          const e = this.stack[this.stack.length - 1],
            t = this.resume(),
            n = this.stack[this.stack.length - 1];
          if (((this.data.inReference = !0), "link" === n.type)) {
            const t = e.children;
            n.children = t;
          } else n.alt = t;
        }
        function L() {
          const e = this.resume();
          this.stack[this.stack.length - 1].url = e;
        }
        function R() {
          const e = this.resume();
          this.stack[this.stack.length - 1].title = e;
        }
        function z() {
          this.data.inReference = void 0;
        }
        function M() {
          this.data.referenceType = "collapsed";
        }
        function j(e) {
          const t = this.resume(),
            n = this.stack[this.stack.length - 1];
          (n.label = t),
            (n.identifier = Et(this.sliceSerialize(e)).toLowerCase()),
            (this.data.referenceType = "full");
        }
        function U(e) {
          this.data.characterReferenceType = e.type;
        }
        function H(e) {
          const t = this.sliceSerialize(e),
            n = this.data.characterReferenceType;
          let u;
          if (n)
            (u = hn(t, "characterReferenceMarkerNumeric" === n ? 10 : 16)),
              (this.data.characterReferenceType = void 0);
          else {
            u = Rt(t);
          }
          this.stack[this.stack.length - 1].value += u;
        }
        function q(e) {
          this.stack.pop().position.end = vn(e.end);
        }
        function V(e) {
          k.call(this, e);
          this.stack[this.stack.length - 1].url = this.sliceSerialize(e);
        }
        function W(e) {
          k.call(this, e);
          this.stack[this.stack.length - 1].url =
            "mailto:" + this.sliceSerialize(e);
        }
        function $() {
          return { type: "blockquote", children: [] };
        }
        function Q() {
          return { type: "code", lang: null, meta: null, value: "" };
        }
        function K() {
          return { type: "inlineCode", value: "" };
        }
        function X() {
          return {
            type: "definition",
            identifier: "",
            label: null,
            title: null,
            url: "",
          };
        }
        function Y() {
          return { type: "emphasis", children: [] };
        }
        function J() {
          return { type: "heading", depth: 0, children: [] };
        }
        function G() {
          return { type: "break" };
        }
        function Z() {
          return { type: "html", value: "" };
        }
        function ee() {
          return { type: "image", title: null, url: "", alt: null };
        }
        function te() {
          return { type: "link", title: null, url: "", children: [] };
        }
        function ne(e) {
          return {
            type: "list",
            ordered: "listOrdered" === e.type,
            start: null,
            spread: e._spread,
            children: [],
          };
        }
        function ue(e) {
          return {
            type: "listItem",
            spread: e._spread,
            checked: null,
            children: [],
          };
        }
        function re() {
          return { type: "paragraph", children: [] };
        }
        function oe() {
          return { type: "strong", children: [] };
        }
        function le() {
          return { type: "text", value: "" };
        }
        function ae() {
          return { type: "thematicBreak" };
        }
      })(n)(
        (function (e) {
          for (; !Ne(e); );
          return e;
        })(
          fn(n)
            .document()
            .write(
              (function () {
                let e,
                  t = 1,
                  n = "",
                  u = !0;
                return function (r, o, i) {
                  const l = [];
                  let a, s, c, d, f;
                  for (
                    r =
                      n +
                      ("string" === typeof r
                        ? r.toString()
                        : new TextDecoder(o || void 0).decode(r)),
                      c = 0,
                      n = "",
                      u && (65279 === r.charCodeAt(0) && c++, (u = void 0));
                    c < r.length;

                  ) {
                    if (
                      ((pn.lastIndex = c),
                      (a = pn.exec(r)),
                      (d = a && void 0 !== a.index ? a.index : r.length),
                      (f = r.charCodeAt(d)),
                      !a)
                    ) {
                      n = r.slice(c);
                      break;
                    }
                    if (10 === f && c === d && e) l.push(-3), (e = void 0);
                    else
                      switch (
                        (e && (l.push(-5), (e = void 0)),
                        c < d && (l.push(r.slice(c, d)), (t += d - c)),
                        f)
                      ) {
                        case 0:
                          l.push(65533), t++;
                          break;
                        case 9:
                          for (s = 4 * Math.ceil(t / 4), l.push(-2); t++ < s; )
                            l.push(-1);
                          break;
                        case 10:
                          l.push(-4), (t = 1);
                          break;
                        default:
                          (e = !0), (t = 1);
                      }
                    c = d + 1;
                  }
                  return (
                    i && (e && l.push(-5), n && l.push(n), l.push(null)), l
                  );
                };
              })()(e, t, !0)
            )
        )
      )
    );
  }
  function vn(e) {
    return { line: e.line, column: e.column, offset: e.offset };
  }
  function Fn(e, t) {
    let n = -1;
    for (; ++n < t.length; ) {
      const u = t[n];
      Array.isArray(u) ? Fn(e, u) : Cn(e, u);
    }
  }
  function Cn(e, t) {
    let n;
    for (n in t)
      if (gn.call(t, n))
        switch (n) {
          case "canContainEols": {
            const u = t[n];
            u && e[n].push(...u);
            break;
          }
          case "transforms": {
            const u = t[n];
            u && e[n].push(...u);
            break;
          }
          case "enter":
          case "exit": {
            const u = t[n];
            u && Object.assign(e[n], u);
            break;
          }
        }
  }
  function En(e, t) {
    throw e
      ? new Error(
          "Cannot close `" +
            e.type +
            "` (" +
            ie({ start: e.start, end: e.end }) +
            "): a different token (`" +
            t.type +
            "`, " +
            ie({ start: t.start, end: t.end }) +
            ") is open"
        )
      : new Error(
          "Cannot close document, a token (`" +
            t.type +
            "`, " +
            ie({ start: t.start, end: t.end }) +
            ") is still open"
        );
  }
  function bn(e) {
    const t = this;
    t.parser = function (n) {
      return yn(
        n,
        h(
          h(h({}, t.data("settings")), e),
          {},
          {
            extensions: t.data("micromarkExtensions") || [],
            mdastExtensions: t.data("fromMarkdownExtensions") || [],
          }
        )
      );
    };
  }
  const An = "object" === typeof self ? self : globalThis,
    wn = (e) =>
      ((e, t) => {
        const n = (t, n) => (e.set(n, t), t),
          u = (r) => {
            if (e.has(r)) return e.get(r);
            const [o, i] = t[r];
            switch (o) {
              case 0:
              case -1:
                return n(i, r);
              case 1: {
                const e = n([], r);
                for (const t of i) e.push(u(t));
                return e;
              }
              case 2: {
                const e = n({}, r);
                for (const [t, n] of i) e[u(t)] = u(n);
                return e;
              }
              case 3:
                return n(new Date(i), r);
              case 4: {
                const { source: e, flags: t } = i;
                return n(new RegExp(e, t), r);
              }
              case 5: {
                const e = n(new Map(), r);
                for (const [t, n] of i) e.set(u(t), u(n));
                return e;
              }
              case 6: {
                const e = n(new Set(), r);
                for (const t of i) e.add(u(t));
                return e;
              }
              case 7: {
                const { name: e, message: t } = i;
                return n(new An[e](t), r);
              }
              case 8:
                return n(BigInt(i), r);
              case "BigInt":
                return n(Object(BigInt(i)), r);
              case "ArrayBuffer":
                return n(new Uint8Array(i).buffer, i);
              case "DataView": {
                const { buffer: e } = new Uint8Array(i);
                return n(new DataView(e), i);
              }
            }
            return n(new An[o](i), r);
          };
        return u;
      })(
        new Map(),
        e
      )(0),
    kn = "",
    { toString: xn } = {},
    { keys: Sn } = Object,
    Bn = (e) => {
      const t = typeof e;
      if ("object" !== t || !e) return [0, t];
      const n = xn.call(e).slice(8, -1);
      switch (n) {
        case "Array":
          return [1, kn];
        case "Object":
          return [2, kn];
        case "Date":
          return [3, kn];
        case "RegExp":
          return [4, kn];
        case "Map":
          return [5, kn];
        case "Set":
          return [6, kn];
        case "DataView":
          return [1, n];
      }
      return n.includes("Array")
        ? [1, n]
        : n.includes("Error")
        ? [7, n]
        : [2, n];
    },
    _n = (e) => {
      let [t, n] = e;
      return 0 === t && ("function" === n || "symbol" === n);
    },
    Pn = function (e) {
      let { json: t, lossy: n } =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const u = [];
      return (
        ((e, t, n, u) => {
          const r = (e, t) => {
              const r = u.push(e) - 1;
              return n.set(t, r), r;
            },
            o = (u) => {
              if (n.has(u)) return n.get(u);
              let [i, l] = Bn(u);
              switch (i) {
                case 0: {
                  let t = u;
                  switch (l) {
                    case "bigint":
                      (i = 8), (t = u.toString());
                      break;
                    case "function":
                    case "symbol":
                      if (e) throw new TypeError("unable to serialize " + l);
                      t = null;
                      break;
                    case "undefined":
                      return r([-1], u);
                  }
                  return r([i, t], u);
                }
                case 1: {
                  if (l) {
                    let e = u;
                    return (
                      "DataView" === l
                        ? (e = new Uint8Array(u.buffer))
                        : "ArrayBuffer" === l && (e = new Uint8Array(u)),
                      r([l, [...e]], u)
                    );
                  }
                  const e = [],
                    t = r([i, e], u);
                  for (const n of u) e.push(o(n));
                  return t;
                }
                case 2: {
                  if (l)
                    switch (l) {
                      case "BigInt":
                        return r([l, u.toString()], u);
                      case "Boolean":
                      case "Number":
                      case "String":
                        return r([l, u.valueOf()], u);
                    }
                  if (t && "toJSON" in u) return o(u.toJSON());
                  const n = [],
                    a = r([i, n], u);
                  for (const t of Sn(u))
                    (!e && _n(Bn(u[t]))) || n.push([o(t), o(u[t])]);
                  return a;
                }
                case 3:
                  return r([i, u.toISOString()], u);
                case 4: {
                  const { source: e, flags: t } = u;
                  return r([i, { source: e, flags: t }], u);
                }
                case 5: {
                  const t = [],
                    n = r([i, t], u);
                  for (const [r, i] of u)
                    (e || (!_n(Bn(r)) && !_n(Bn(i)))) && t.push([o(r), o(i)]);
                  return n;
                }
                case 6: {
                  const t = [],
                    n = r([i, t], u);
                  for (const r of u) (!e && _n(Bn(r))) || t.push(o(r));
                  return n;
                }
              }
              const { message: a } = u;
              return r([i, { name: l, message: a }], u);
            };
          return o;
        })(
          !(t || n),
          !!t,
          new Map(),
          u
        )(e),
        u
      );
    },
    Tn =
      "function" === typeof structuredClone
        ? (e, t) =>
            t && ("json" in t || "lossy" in t)
              ? wn(Pn(e, t))
              : structuredClone(e)
        : (e, t) => wn(Pn(e, t));
  function On(e) {
    const t = [];
    let n = -1,
      u = 0,
      r = 0;
    for (; ++n < e.length; ) {
      const o = e.charCodeAt(n);
      let i = "";
      if (37 === o && Ue(e.charCodeAt(n + 1)) && Ue(e.charCodeAt(n + 2))) r = 2;
      else if (o < 128)
        /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) ||
          (i = String.fromCharCode(o));
      else if (o > 55295 && o < 57344) {
        const t = e.charCodeAt(n + 1);
        o < 56320 && t > 56319 && t < 57344
          ? ((i = String.fromCharCode(o, t)), (r = 1))
          : (i = "\ufffd");
      } else i = String.fromCharCode(o);
      i &&
        (t.push(e.slice(u, n), encodeURIComponent(i)),
        (u = n + r + 1),
        (i = "")),
        r && ((n += r), (r = 0));
    }
    return t.join("") + e.slice(u);
  }
  function In(e, t) {
    const n = [{ type: "text", value: "\u21a9" }];
    return (
      t > 1 &&
        n.push({
          type: "element",
          tagName: "sup",
          properties: {},
          children: [{ type: "text", value: String(t) }],
        }),
      n
    );
  }
  function Nn(e, t) {
    return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
  }
  function Ln(e, t) {
    if (null == e) return {};
    var n,
      u,
      r = (function (e, t) {
        if (null == e) return {};
        var n = {};
        for (var u in e)
          if ({}.hasOwnProperty.call(e, u)) {
            if (-1 !== t.indexOf(u)) continue;
            n[u] = e[u];
          }
        return n;
      })(e, t);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      for (u = 0; u < o.length; u++)
        (n = o[u]),
          -1 === t.indexOf(n) &&
            {}.propertyIsEnumerable.call(e, n) &&
            (r[n] = e[n]);
    }
    return r;
  }
  const Rn = function (e) {
    if (null === e || void 0 === e) return Mn;
    if ("function" === typeof e) return zn(e);
    if ("object" === typeof e)
      return Array.isArray(e)
        ? (function (e) {
            const t = [];
            let n = -1;
            for (; ++n < e.length; ) t[n] = Rn(e[n]);
            return zn(u);
            function u() {
              let e = -1;
              for (
                var n = arguments.length, u = new Array(n), r = 0;
                r < n;
                r++
              )
                u[r] = arguments[r];
              for (; ++e < t.length; ) if (t[e].apply(this, u)) return !0;
              return !1;
            }
          })(e)
        : (function (e) {
            const t = e;
            return zn(n);
            function n(n) {
              const u = n;
              let r;
              for (r in e) if (u[r] !== t[r]) return !1;
              return !0;
            }
          })(e);
    if ("string" === typeof e)
      return (function (e) {
        return zn(t);
        function t(t) {
          return t && t.type === e;
        }
      })(e);
    throw new Error("Expected function, string, or object as test");
  };
  function zn(e) {
    return function (t, n, u) {
      return Boolean(
        jn(t) &&
          e.call(this, t, "number" === typeof n ? n : void 0, u || void 0)
      );
    };
  }
  function Mn() {
    return !0;
  }
  function jn(e) {
    return null !== e && "object" === typeof e && "type" in e;
  }
  const Un = [],
    Hn = !0,
    qn = !1;
  function Vn(e, t, n, u) {
    let r;
    "function" === typeof t && "function" !== typeof n
      ? ((u = n), (n = t))
      : (r = t);
    const o = Rn(r),
      i = u ? -1 : 1;
    !(function e(r, l, a) {
      const s = r && "object" === typeof r ? r : {};
      if ("string" === typeof s.type) {
        const e =
          "string" === typeof s.tagName
            ? s.tagName
            : "string" === typeof s.name
            ? s.name
            : void 0;
        Object.defineProperty(c, "name", {
          value: "node (" + r.type + (e ? "<" + e + ">" : "") + ")",
        });
      }
      return c;
      function c() {
        let s,
          c,
          d,
          f = Un;
        if (
          (!t || o(r, l, a[a.length - 1] || void 0)) &&
          ((f = (function (e) {
            if (Array.isArray(e)) return e;
            if ("number" === typeof e) return [Hn, e];
            return null === e || void 0 === e ? Un : [e];
          })(n(r, a))),
          f[0] === qn)
        )
          return f;
        if ("children" in r && r.children) {
          const t = r;
          if (t.children && "skip" !== f[0])
            for (
              c = (u ? t.children.length : -1) + i, d = a.concat(t);
              c > -1 && c < t.children.length;

            ) {
              const n = t.children[c];
              if (((s = e(n, c, d)()), s[0] === qn)) return s;
              c = "number" === typeof s[1] ? s[1] : c + i;
            }
        }
        return f;
      }
    })(e, void 0, [])();
  }
  function Wn(e, t, n, u) {
    let r, o, i;
    "function" === typeof t && "function" !== typeof n
      ? ((o = void 0), (i = t), (r = n))
      : ((o = t), (i = n), (r = u)),
      Vn(
        e,
        o,
        function (e, t) {
          const n = t[t.length - 1],
            u = n ? n.children.indexOf(e) : void 0;
          return i(e, u, n);
        },
        r
      );
  }
  function $n(e, t) {
    const n = t.referenceType;
    let u = "]";
    if (
      ("collapsed" === n
        ? (u += "[]")
        : "full" === n && (u += "[" + (t.label || t.identifier) + "]"),
      "imageReference" === t.type)
    )
      return [{ type: "text", value: "![" + t.alt + u }];
    const r = e.all(t),
      o = r[0];
    o && "text" === o.type
      ? (o.value = "[" + o.value)
      : r.unshift({ type: "text", value: "[" });
    const i = r[r.length - 1];
    return (
      i && "text" === i.type
        ? (i.value += u)
        : r.push({ type: "text", value: u }),
      r
    );
  }
  function Qn(e) {
    const t = e.spread;
    return null === t || void 0 === t ? e.children.length > 1 : t;
  }
  function Kn(e) {
    const t = String(e),
      n = /\r?\n|\r/g;
    let u = n.exec(t),
      r = 0;
    const o = [];
    for (; u; )
      o.push(Xn(t.slice(r, u.index), r > 0, !0), u[0]),
        (r = u.index + u[0].length),
        (u = n.exec(t));
    return o.push(Xn(t.slice(r), r > 0, !1)), o.join("");
  }
  function Xn(e, t, n) {
    let u = 0,
      r = e.length;
    if (t) {
      let t = e.codePointAt(u);
      for (; 9 === t || 32 === t; ) u++, (t = e.codePointAt(u));
    }
    if (n) {
      let t = e.codePointAt(r - 1);
      for (; 9 === t || 32 === t; ) r--, (t = e.codePointAt(r - 1));
    }
    return r > u ? e.slice(u, r) : "";
  }
  const Yn = {
    blockquote: function (e, t) {
      const n = {
        type: "element",
        tagName: "blockquote",
        properties: {},
        children: e.wrap(e.all(t), !0),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    break: function (e, t) {
      const n = {
        type: "element",
        tagName: "br",
        properties: {},
        children: [],
      };
      return e.patch(t, n), [e.applyData(t, n), { type: "text", value: "\n" }];
    },
    code: function (e, t) {
      const n = t.value ? t.value + "\n" : "",
        u = {},
        r = t.lang ? t.lang.split(/\s+/) : [];
      r.length > 0 && (u.className = ["language-" + r[0]]);
      let o = {
        type: "element",
        tagName: "code",
        properties: u,
        children: [{ type: "text", value: n }],
      };
      return (
        t.meta && (o.data = { meta: t.meta }),
        e.patch(t, o),
        (o = e.applyData(t, o)),
        (o = {
          type: "element",
          tagName: "pre",
          properties: {},
          children: [o],
        }),
        e.patch(t, o),
        o
      );
    },
    delete: function (e, t) {
      const n = {
        type: "element",
        tagName: "del",
        properties: {},
        children: e.all(t),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    emphasis: function (e, t) {
      const n = {
        type: "element",
        tagName: "em",
        properties: {},
        children: e.all(t),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    footnoteReference: function (e, t) {
      const n =
          "string" === typeof e.options.clobberPrefix
            ? e.options.clobberPrefix
            : "user-content-",
        u = String(t.identifier).toUpperCase(),
        r = On(u.toLowerCase()),
        o = e.footnoteOrder.indexOf(u);
      let i,
        l = e.footnoteCounts.get(u);
      void 0 === l
        ? ((l = 0), e.footnoteOrder.push(u), (i = e.footnoteOrder.length))
        : (i = o + 1),
        (l += 1),
        e.footnoteCounts.set(u, l);
      const a = {
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + n + "fn-" + r,
          id: n + "fnref-" + r + (l > 1 ? "-" + l : ""),
          dataFootnoteRef: !0,
          ariaDescribedBy: ["footnote-label"],
        },
        children: [{ type: "text", value: String(i) }],
      };
      e.patch(t, a);
      const s = {
        type: "element",
        tagName: "sup",
        properties: {},
        children: [a],
      };
      return e.patch(t, s), e.applyData(t, s);
    },
    heading: function (e, t) {
      const n = {
        type: "element",
        tagName: "h" + t.depth,
        properties: {},
        children: e.all(t),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    html: function (e, t) {
      if (e.options.allowDangerousHtml) {
        const n = { type: "raw", value: t.value };
        return e.patch(t, n), e.applyData(t, n);
      }
    },
    imageReference: function (e, t) {
      const n = String(t.identifier).toUpperCase(),
        u = e.definitionById.get(n);
      if (!u) return $n(e, t);
      const r = { src: On(u.url || ""), alt: t.alt };
      null !== u.title && void 0 !== u.title && (r.title = u.title);
      const o = {
        type: "element",
        tagName: "img",
        properties: r,
        children: [],
      };
      return e.patch(t, o), e.applyData(t, o);
    },
    image: function (e, t) {
      const n = { src: On(t.url) };
      null !== t.alt && void 0 !== t.alt && (n.alt = t.alt),
        null !== t.title && void 0 !== t.title && (n.title = t.title);
      const u = {
        type: "element",
        tagName: "img",
        properties: n,
        children: [],
      };
      return e.patch(t, u), e.applyData(t, u);
    },
    inlineCode: function (e, t) {
      const n = { type: "text", value: t.value.replace(/\r?\n|\r/g, " ") };
      e.patch(t, n);
      const u = {
        type: "element",
        tagName: "code",
        properties: {},
        children: [n],
      };
      return e.patch(t, u), e.applyData(t, u);
    },
    linkReference: function (e, t) {
      const n = String(t.identifier).toUpperCase(),
        u = e.definitionById.get(n);
      if (!u) return $n(e, t);
      const r = { href: On(u.url || "") };
      null !== u.title && void 0 !== u.title && (r.title = u.title);
      const o = {
        type: "element",
        tagName: "a",
        properties: r,
        children: e.all(t),
      };
      return e.patch(t, o), e.applyData(t, o);
    },
    link: function (e, t) {
      const n = { href: On(t.url) };
      null !== t.title && void 0 !== t.title && (n.title = t.title);
      const u = {
        type: "element",
        tagName: "a",
        properties: n,
        children: e.all(t),
      };
      return e.patch(t, u), e.applyData(t, u);
    },
    listItem: function (e, t, n) {
      const u = e.all(t),
        r = n
          ? (function (e) {
              let t = !1;
              if ("list" === e.type) {
                t = e.spread || !1;
                const n = e.children;
                let u = -1;
                for (; !t && ++u < n.length; ) t = Qn(n[u]);
              }
              return t;
            })(n)
          : Qn(t),
        o = {},
        i = [];
      if ("boolean" === typeof t.checked) {
        const e = u[0];
        let n;
        e && "element" === e.type && "p" === e.tagName
          ? (n = e)
          : ((n = {
              type: "element",
              tagName: "p",
              properties: {},
              children: [],
            }),
            u.unshift(n)),
          n.children.length > 0 &&
            n.children.unshift({ type: "text", value: " " }),
          n.children.unshift({
            type: "element",
            tagName: "input",
            properties: { type: "checkbox", checked: t.checked, disabled: !0 },
            children: [],
          }),
          (o.className = ["task-list-item"]);
      }
      let l = -1;
      for (; ++l < u.length; ) {
        const e = u[l];
        (r || 0 !== l || "element" !== e.type || "p" !== e.tagName) &&
          i.push({ type: "text", value: "\n" }),
          "element" !== e.type || "p" !== e.tagName || r
            ? i.push(e)
            : i.push(...e.children);
      }
      const a = u[u.length - 1];
      a &&
        (r || "element" !== a.type || "p" !== a.tagName) &&
        i.push({ type: "text", value: "\n" });
      const s = { type: "element", tagName: "li", properties: o, children: i };
      return e.patch(t, s), e.applyData(t, s);
    },
    list: function (e, t) {
      const n = {},
        u = e.all(t);
      let r = -1;
      for (
        "number" === typeof t.start && 1 !== t.start && (n.start = t.start);
        ++r < u.length;

      ) {
        const e = u[r];
        if (
          "element" === e.type &&
          "li" === e.tagName &&
          e.properties &&
          Array.isArray(e.properties.className) &&
          e.properties.className.includes("task-list-item")
        ) {
          n.className = ["contains-task-list"];
          break;
        }
      }
      const o = {
        type: "element",
        tagName: t.ordered ? "ol" : "ul",
        properties: n,
        children: e.wrap(u, !0),
      };
      return e.patch(t, o), e.applyData(t, o);
    },
    paragraph: function (e, t) {
      const n = {
        type: "element",
        tagName: "p",
        properties: {},
        children: e.all(t),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    root: function (e, t) {
      const n = { type: "root", children: e.wrap(e.all(t)) };
      return e.patch(t, n), e.applyData(t, n);
    },
    strong: function (e, t) {
      const n = {
        type: "element",
        tagName: "strong",
        properties: {},
        children: e.all(t),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    table: function (e, t) {
      const n = e.all(t),
        u = n.shift(),
        r = [];
      if (u) {
        const n = {
          type: "element",
          tagName: "thead",
          properties: {},
          children: e.wrap([u], !0),
        };
        e.patch(t.children[0], n), r.push(n);
      }
      if (n.length > 0) {
        const u = {
            type: "element",
            tagName: "tbody",
            properties: {},
            children: e.wrap(n, !0),
          },
          o = re(t.children[1]),
          i = ue(t.children[t.children.length - 1]);
        o && i && (u.position = { start: o, end: i }), r.push(u);
      }
      const o = {
        type: "element",
        tagName: "table",
        properties: {},
        children: e.wrap(r, !0),
      };
      return e.patch(t, o), e.applyData(t, o);
    },
    tableCell: function (e, t) {
      const n = {
        type: "element",
        tagName: "td",
        properties: {},
        children: e.all(t),
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    tableRow: function (e, t, n) {
      const u = n ? n.children : void 0,
        r = 0 === (u ? u.indexOf(t) : 1) ? "th" : "td",
        o = n && "table" === n.type ? n.align : void 0,
        i = o ? o.length : t.children.length;
      let l = -1;
      const a = [];
      for (; ++l < i; ) {
        const n = t.children[l],
          u = {},
          i = o ? o[l] : void 0;
        i && (u.align = i);
        let s = { type: "element", tagName: r, properties: u, children: [] };
        n && ((s.children = e.all(n)), e.patch(n, s), (s = e.applyData(n, s))),
          a.push(s);
      }
      const s = {
        type: "element",
        tagName: "tr",
        properties: {},
        children: e.wrap(a, !0),
      };
      return e.patch(t, s), e.applyData(t, s);
    },
    text: function (e, t) {
      const n = { type: "text", value: Kn(String(t.value)) };
      return e.patch(t, n), e.applyData(t, n);
    },
    thematicBreak: function (e, t) {
      const n = {
        type: "element",
        tagName: "hr",
        properties: {},
        children: [],
      };
      return e.patch(t, n), e.applyData(t, n);
    },
    toml: Jn,
    yaml: Jn,
    definition: Jn,
    footnoteDefinition: Jn,
  };
  function Jn() {}
  const Gn = ["children"],
    Zn = {}.hasOwnProperty,
    eu = {};
  function tu(e, t) {
    e.position &&
      (t.position = (function (e) {
        const t = re(e),
          n = ue(e);
        if (t && n) return { start: t, end: n };
      })(e));
  }
  function nu(e, t) {
    let n = t;
    if (e && e.data) {
      const t = e.data.hName,
        u = e.data.hChildren,
        r = e.data.hProperties;
      if ("string" === typeof t)
        if ("element" === n.type) n.tagName = t;
        else {
          n = {
            type: "element",
            tagName: t,
            properties: {},
            children: "children" in n ? n.children : [n],
          };
        }
      "element" === n.type && r && Object.assign(n.properties, Tn(r)),
        "children" in n &&
          n.children &&
          null !== u &&
          void 0 !== u &&
          (n.children = u);
    }
    return n;
  }
  function uu(e, t) {
    const n = t.data || {},
      u =
        !("value" in t) || Zn.call(n, "hProperties") || Zn.call(n, "hChildren")
          ? {
              type: "element",
              tagName: "div",
              properties: {},
              children: e.all(t),
            }
          : { type: "text", value: t.value };
    return e.patch(t, u), e.applyData(t, u);
  }
  function ru(e, t) {
    const n = [];
    let u = -1;
    for (t && n.push({ type: "text", value: "\n" }); ++u < e.length; )
      u && n.push({ type: "text", value: "\n" }), n.push(e[u]);
    return t && e.length > 0 && n.push({ type: "text", value: "\n" }), n;
  }
  function ou(e) {
    let t = 0,
      n = e.charCodeAt(t);
    for (; 9 === n || 32 === n; ) t++, (n = e.charCodeAt(t));
    return e.slice(t);
  }
  function iu(e, t) {
    const n = (function (e, t) {
        const n = t || eu,
          u = new Map(),
          r = new Map(),
          o = new Map(),
          i = h(h({}, Yn), n.handlers),
          l = {
            all: function (e) {
              const t = [];
              if ("children" in e) {
                const n = e.children;
                let u = -1;
                for (; ++u < n.length; ) {
                  const r = l.one(n[u], e);
                  if (r) {
                    if (
                      u &&
                      "break" === n[u - 1].type &&
                      (Array.isArray(r) ||
                        "text" !== r.type ||
                        (r.value = ou(r.value)),
                      !Array.isArray(r) && "element" === r.type)
                    ) {
                      const e = r.children[0];
                      e && "text" === e.type && (e.value = ou(e.value));
                    }
                    Array.isArray(r) ? t.push(...r) : t.push(r);
                  }
                }
              }
              return t;
            },
            applyData: nu,
            definitionById: u,
            footnoteById: r,
            footnoteCounts: o,
            footnoteOrder: [],
            handlers: i,
            one: function (e, t) {
              const n = e.type,
                u = l.handlers[n];
              if (Zn.call(l.handlers, n) && u) return u(l, e, t);
              if (l.options.passThrough && l.options.passThrough.includes(n)) {
                if ("children" in e) {
                  const { children: t } = e,
                    n = Ln(e, Gn),
                    u = Tn(n);
                  return (u.children = l.all(e)), u;
                }
                return Tn(e);
              }
              return (l.options.unknownHandler || uu)(l, e, t);
            },
            options: n,
            patch: tu,
            wrap: ru,
          };
        return (
          Wn(e, function (e) {
            if ("definition" === e.type || "footnoteDefinition" === e.type) {
              const t = "definition" === e.type ? u : r,
                n = String(e.identifier).toUpperCase();
              t.has(n) || t.set(n, e);
            }
          }),
          l
        );
      })(e, t),
      u = n.one(e, void 0),
      r = (function (e) {
        const t =
            "string" === typeof e.options.clobberPrefix
              ? e.options.clobberPrefix
              : "user-content-",
          n = e.options.footnoteBackContent || In,
          u = e.options.footnoteBackLabel || Nn,
          r = e.options.footnoteLabel || "Footnotes",
          o = e.options.footnoteLabelTagName || "h2",
          i = e.options.footnoteLabelProperties || { className: ["sr-only"] },
          l = [];
        let a = -1;
        for (; ++a < e.footnoteOrder.length; ) {
          const r = e.footnoteById.get(e.footnoteOrder[a]);
          if (!r) continue;
          const o = e.all(r),
            i = String(r.identifier).toUpperCase(),
            s = On(i.toLowerCase());
          let c = 0;
          const d = [],
            f = e.footnoteCounts.get(i);
          for (; void 0 !== f && ++c <= f; ) {
            d.length > 0 && d.push({ type: "text", value: " " });
            let e = "string" === typeof n ? n : n(a, c);
            "string" === typeof e && (e = { type: "text", value: e }),
              d.push({
                type: "element",
                tagName: "a",
                properties: {
                  href: "#" + t + "fnref-" + s + (c > 1 ? "-" + c : ""),
                  dataFootnoteBackref: "",
                  ariaLabel: "string" === typeof u ? u : u(a, c),
                  className: ["data-footnote-backref"],
                },
                children: Array.isArray(e) ? e : [e],
              });
          }
          const p = o[o.length - 1];
          if (p && "element" === p.type && "p" === p.tagName) {
            const e = p.children[p.children.length - 1];
            e && "text" === e.type
              ? (e.value += " ")
              : p.children.push({ type: "text", value: " " }),
              p.children.push(...d);
          } else o.push(...d);
          const h = {
            type: "element",
            tagName: "li",
            properties: { id: t + "fn-" + s },
            children: e.wrap(o, !0),
          };
          e.patch(r, h), l.push(h);
        }
        if (0 !== l.length)
          return {
            type: "element",
            tagName: "section",
            properties: { dataFootnotes: !0, className: ["footnotes"] },
            children: [
              {
                type: "element",
                tagName: o,
                properties: h(h({}, Tn(i)), {}, { id: "footnote-label" }),
                children: [{ type: "text", value: r }],
              },
              { type: "text", value: "\n" },
              {
                type: "element",
                tagName: "ol",
                properties: {},
                children: e.wrap(l, !0),
              },
              { type: "text", value: "\n" },
            ],
          };
      })(n),
      o = Array.isArray(u)
        ? { type: "root", children: u }
        : u || { type: "root", children: [] };
    return r && o.children.push({ type: "text", value: "\n" }, r), o;
  }
  function lu(e, t) {
    return e && "run" in e
      ? async function (n, u) {
          const r = iu(n, h({ file: u }, t));
          await e.run(r, u);
        }
      : function (n, u) {
          return iu(n, h({ file: u }, e || t));
        };
  }
  function au(e) {
    if (e) throw e;
  }
  var su = n(240);
  function cu(e) {
    if ("object" !== typeof e || null === e) return !1;
    const t = Object.getPrototypeOf(e);
    return (
      (null === t ||
        t === Object.prototype ||
        null === Object.getPrototypeOf(t)) &&
      !(Symbol.toStringTag in e) &&
      !(Symbol.iterator in e)
    );
  }
  function du() {
    const e = [],
      t = {
        run: function () {
          for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++)
            n[u] = arguments[u];
          let r = -1;
          const o = n.pop();
          if ("function" !== typeof o)
            throw new TypeError("Expected function as last argument, not " + o);
          !(function t(u) {
            const i = e[++r];
            let l = -1;
            if (u) o(u);
            else {
              for (
                var a = arguments.length,
                  s = new Array(a > 1 ? a - 1 : 0),
                  c = 1;
                c < a;
                c++
              )
                s[c - 1] = arguments[c];
              for (; ++l < n.length; )
                (null !== s[l] && void 0 !== s[l]) || (s[l] = n[l]);
              (n = s),
                i
                  ? (function (e, t) {
                      let n;
                      return r;
                      function r() {
                        for (
                          var t = arguments.length, r = new Array(t), l = 0;
                          l < t;
                          l++
                        )
                          r[l] = arguments[l];
                        const a = e.length > r.length;
                        let s;
                        a && r.push(o);
                        try {
                          s = e.apply(this, r);
                        } catch (u) {
                          if (a && n) throw u;
                          return o(u);
                        }
                        a ||
                          (s && s.then && "function" === typeof s.then
                            ? s.then(i, o)
                            : s instanceof Error
                            ? o(s)
                            : i(s));
                      }
                      function o(e) {
                        if (!n) {
                          n = !0;
                          for (
                            var u = arguments.length,
                              r = new Array(u > 1 ? u - 1 : 0),
                              o = 1;
                            o < u;
                            o++
                          )
                            r[o - 1] = arguments[o];
                          t(e, ...r);
                        }
                      }
                      function i(e) {
                        o(null, e);
                      }
                    })(
                      i,
                      t
                    )(...s)
                  : o(null, ...s);
            }
          })(null, ...n);
        },
        use: function (n) {
          if ("function" !== typeof n)
            throw new TypeError(
              "Expected `middelware` to be a function, not " + n
            );
          return e.push(n), t;
        },
      };
    return t;
  }
  const fu = {
    basename: function (e, t) {
      if (void 0 !== t && "string" !== typeof t)
        throw new TypeError('"ext" argument must be a string');
      pu(e);
      let n,
        u = 0,
        r = -1,
        o = e.length;
      if (void 0 === t || 0 === t.length || t.length > e.length) {
        for (; o--; )
          if (47 === e.codePointAt(o)) {
            if (n) {
              u = o + 1;
              break;
            }
          } else r < 0 && ((n = !0), (r = o + 1));
        return r < 0 ? "" : e.slice(u, r);
      }
      if (t === e) return "";
      let i = -1,
        l = t.length - 1;
      for (; o--; )
        if (47 === e.codePointAt(o)) {
          if (n) {
            u = o + 1;
            break;
          }
        } else
          i < 0 && ((n = !0), (i = o + 1)),
            l > -1 &&
              (e.codePointAt(o) === t.codePointAt(l--)
                ? l < 0 && (r = o)
                : ((l = -1), (r = i)));
      u === r ? (r = i) : r < 0 && (r = e.length);
      return e.slice(u, r);
    },
    dirname: function (e) {
      if ((pu(e), 0 === e.length)) return ".";
      let t,
        n = -1,
        u = e.length;
      for (; --u; )
        if (47 === e.codePointAt(u)) {
          if (t) {
            n = u;
            break;
          }
        } else t || (t = !0);
      return n < 0
        ? 47 === e.codePointAt(0)
          ? "/"
          : "."
        : 1 === n && 47 === e.codePointAt(0)
        ? "//"
        : e.slice(0, n);
    },
    extname: function (e) {
      pu(e);
      let t,
        n = e.length,
        u = -1,
        r = 0,
        o = -1,
        i = 0;
      for (; n--; ) {
        const l = e.codePointAt(n);
        if (47 !== l)
          u < 0 && ((t = !0), (u = n + 1)),
            46 === l
              ? o < 0
                ? (o = n)
                : 1 !== i && (i = 1)
              : o > -1 && (i = -1);
        else if (t) {
          r = n + 1;
          break;
        }
      }
      if (o < 0 || u < 0 || 0 === i || (1 === i && o === u - 1 && o === r + 1))
        return "";
      return e.slice(o, u);
    },
    join: function () {
      let e,
        t = -1;
      for (var n = arguments.length, u = new Array(n), r = 0; r < n; r++)
        u[r] = arguments[r];
      for (; ++t < u.length; )
        pu(u[t]), u[t] && (e = void 0 === e ? u[t] : e + "/" + u[t]);
      return void 0 === e
        ? "."
        : (function (e) {
            pu(e);
            const t = 47 === e.codePointAt(0);
            let n = (function (e, t) {
              let n,
                u,
                r = "",
                o = 0,
                i = -1,
                l = 0,
                a = -1;
              for (; ++a <= e.length; ) {
                if (a < e.length) n = e.codePointAt(a);
                else {
                  if (47 === n) break;
                  n = 47;
                }
                if (47 === n) {
                  if (i === a - 1 || 1 === l);
                  else if (i !== a - 1 && 2 === l) {
                    if (
                      r.length < 2 ||
                      2 !== o ||
                      46 !== r.codePointAt(r.length - 1) ||
                      46 !== r.codePointAt(r.length - 2)
                    )
                      if (r.length > 2) {
                        if (((u = r.lastIndexOf("/")), u !== r.length - 1)) {
                          u < 0
                            ? ((r = ""), (o = 0))
                            : ((r = r.slice(0, u)),
                              (o = r.length - 1 - r.lastIndexOf("/"))),
                            (i = a),
                            (l = 0);
                          continue;
                        }
                      } else if (r.length > 0) {
                        (r = ""), (o = 0), (i = a), (l = 0);
                        continue;
                      }
                    t && ((r = r.length > 0 ? r + "/.." : ".."), (o = 2));
                  } else
                    r.length > 0
                      ? (r += "/" + e.slice(i + 1, a))
                      : (r = e.slice(i + 1, a)),
                      (o = a - i - 1);
                  (i = a), (l = 0);
                } else 46 === n && l > -1 ? l++ : (l = -1);
              }
              return r;
            })(e, !t);
            0 !== n.length || t || (n = ".");
            n.length > 0 && 47 === e.codePointAt(e.length - 1) && (n += "/");
            return t ? "/" + n : n;
          })(e);
    },
    sep: "/",
  };
  function pu(e) {
    if ("string" !== typeof e)
      throw new TypeError(
        "Path must be a string. Received " + JSON.stringify(e)
      );
  }
  const hu = {
    cwd: function () {
      return "/";
    },
  };
  function Du(e) {
    return Boolean(
      null !== e &&
        "object" === typeof e &&
        "href" in e &&
        e.href &&
        "protocol" in e &&
        e.protocol &&
        void 0 === e.auth
    );
  }
  function mu(e) {
    if ("string" === typeof e) e = new URL(e);
    else if (!Du(e)) {
      const t = new TypeError(
        'The "path" argument must be of type string or an instance of URL. Received `' +
          e +
          "`"
      );
      throw ((t.code = "ERR_INVALID_ARG_TYPE"), t);
    }
    if ("file:" !== e.protocol) {
      const e = new TypeError("The URL must be of scheme file");
      throw ((e.code = "ERR_INVALID_URL_SCHEME"), e);
    }
    return (function (e) {
      if ("" !== e.hostname) {
        const e = new TypeError(
          'File URL host must be "localhost" or empty on darwin'
        );
        throw ((e.code = "ERR_INVALID_FILE_URL_HOST"), e);
      }
      const t = e.pathname;
      let n = -1;
      for (; ++n < t.length; )
        if (37 === t.codePointAt(n) && 50 === t.codePointAt(n + 1)) {
          const e = t.codePointAt(n + 2);
          if (70 === e || 102 === e) {
            const e = new TypeError(
              "File URL path must not include encoded / characters"
            );
            throw ((e.code = "ERR_INVALID_FILE_URL_PATH"), e);
          }
        }
      return decodeURIComponent(t);
    })(e);
  }
  const gu = ["history", "path", "basename", "stem", "extname", "dirname"];
  class yu {
    constructor(e) {
      let t;
      (t = e
        ? Du(e)
          ? { path: e }
          : "string" === typeof e ||
            (function (e) {
              return Boolean(
                e &&
                  "object" === typeof e &&
                  "byteLength" in e &&
                  "byteOffset" in e
              );
            })(e)
          ? { value: e }
          : e
        : {}),
        (this.cwd = "cwd" in t ? "" : hu.cwd()),
        (this.data = {}),
        (this.history = []),
        (this.messages = []),
        this.value,
        this.map,
        this.result,
        this.stored;
      let n,
        u = -1;
      for (; ++u < gu.length; ) {
        const e = gu[u];
        e in t &&
          void 0 !== t[e] &&
          null !== t[e] &&
          (this[e] = "history" === e ? [...t[e]] : t[e]);
      }
      for (n in t) gu.includes(n) || (this[n] = t[n]);
    }
    get basename() {
      return "string" === typeof this.path ? fu.basename(this.path) : void 0;
    }
    set basename(e) {
      Fu(e, "basename"),
        vu(e, "basename"),
        (this.path = fu.join(this.dirname || "", e));
    }
    get dirname() {
      return "string" === typeof this.path ? fu.dirname(this.path) : void 0;
    }
    set dirname(e) {
      Cu(this.basename, "dirname"),
        (this.path = fu.join(e || "", this.basename));
    }
    get extname() {
      return "string" === typeof this.path ? fu.extname(this.path) : void 0;
    }
    set extname(e) {
      if ((vu(e, "extname"), Cu(this.dirname, "extname"), e)) {
        if (46 !== e.codePointAt(0))
          throw new Error("`extname` must start with `.`");
        if (e.includes(".", 1))
          throw new Error("`extname` cannot contain multiple dots");
      }
      this.path = fu.join(this.dirname, this.stem + (e || ""));
    }
    get path() {
      return this.history[this.history.length - 1];
    }
    set path(e) {
      Du(e) && (e = mu(e)),
        Fu(e, "path"),
        this.path !== e && this.history.push(e);
    }
    get stem() {
      return "string" === typeof this.path
        ? fu.basename(this.path, this.extname)
        : void 0;
    }
    set stem(e) {
      Fu(e, "stem"),
        vu(e, "stem"),
        (this.path = fu.join(this.dirname || "", e + (this.extname || "")));
    }
    fail(e, t, n) {
      const u = this.message(e, t, n);
      throw ((u.fatal = !0), u);
    }
    info(e, t, n) {
      const u = this.message(e, t, n);
      return (u.fatal = void 0), u;
    }
    message(e, t, n) {
      const u = new ce(e, t, n);
      return (
        this.path &&
          ((u.name = this.path + ":" + u.name), (u.file = this.path)),
        (u.fatal = !1),
        this.messages.push(u),
        u
      );
    }
    toString(e) {
      if (void 0 === this.value) return "";
      if ("string" === typeof this.value) return this.value;
      return new TextDecoder(e || void 0).decode(this.value);
    }
  }
  function vu(e, t) {
    if (e && e.includes(fu.sep))
      throw new Error(
        "`" + t + "` cannot be a path: did not expect `" + fu.sep + "`"
      );
  }
  function Fu(e, t) {
    if (!e) throw new Error("`" + t + "` cannot be empty");
  }
  function Cu(e, t) {
    if (!e)
      throw new Error("Setting `" + t + "` requires `path` to be set too");
  }
  const Eu = function (e) {
      const t = this.constructor.prototype,
        n = t[e],
        u = function () {
          return n.apply(u, arguments);
        };
      return Object.setPrototypeOf(u, t), u;
    },
    bu = {}.hasOwnProperty;
  class Au extends Eu {
    constructor() {
      super("copy"),
        (this.Compiler = void 0),
        (this.Parser = void 0),
        (this.attachers = []),
        (this.compiler = void 0),
        (this.freezeIndex = -1),
        (this.frozen = void 0),
        (this.namespace = {}),
        (this.parser = void 0),
        (this.transformers = du());
    }
    copy() {
      const e = new Au();
      let t = -1;
      for (; ++t < this.attachers.length; ) {
        const n = this.attachers[t];
        e.use(...n);
      }
      return e.data(su(!0, {}, this.namespace)), e;
    }
    data(e, t) {
      return "string" === typeof e
        ? 2 === arguments.length
          ? (Su("data", this.frozen), (this.namespace[e] = t), this)
          : (bu.call(this.namespace, e) && this.namespace[e]) || void 0
        : e
        ? (Su("data", this.frozen), (this.namespace = e), this)
        : this.namespace;
    }
    freeze() {
      if (this.frozen) return this;
      const e = this;
      for (; ++this.freezeIndex < this.attachers.length; ) {
        const [t, ...n] = this.attachers[this.freezeIndex];
        if (!1 === n[0]) continue;
        !0 === n[0] && (n[0] = void 0);
        const u = t.call(e, ...n);
        "function" === typeof u && this.transformers.use(u);
      }
      return (
        (this.frozen = !0), (this.freezeIndex = Number.POSITIVE_INFINITY), this
      );
    }
    parse(e) {
      this.freeze();
      const t = Pu(e),
        n = this.parser || this.Parser;
      return ku("parse", n), n(String(t), t);
    }
    process(e, t) {
      const n = this;
      return (
        this.freeze(),
        ku("process", this.parser || this.Parser),
        xu("process", this.compiler || this.Compiler),
        t ? u(void 0, t) : new Promise(u)
      );
      function u(u, r) {
        const o = Pu(e),
          i = n.parse(o);
        function l(e, n) {
          e || !n ? r(e) : u ? u(n) : t(void 0, n);
        }
        n.run(i, o, function (e, t, u) {
          if (e || !t || !u) return l(e);
          const r = t,
            o = n.stringify(r, u);
          var i;
          "string" === typeof (i = o) ||
          (function (e) {
            return Boolean(
              e &&
                "object" === typeof e &&
                "byteLength" in e &&
                "byteOffset" in e
            );
          })(i)
            ? (u.value = o)
            : (u.result = o),
            l(e, u);
        });
      }
    }
    processSync(e) {
      let t,
        n = !1;
      return (
        this.freeze(),
        ku("processSync", this.parser || this.Parser),
        xu("processSync", this.compiler || this.Compiler),
        this.process(e, function (e, u) {
          (n = !0), au(e), (t = u);
        }),
        _u("processSync", "process", n),
        t
      );
    }
    run(e, t, n) {
      Bu(e), this.freeze();
      const u = this.transformers;
      return (
        n || "function" !== typeof t || ((n = t), (t = void 0)),
        n ? r(void 0, n) : new Promise(r)
      );
      function r(r, o) {
        const i = Pu(t);
        u.run(e, i, function (t, u, i) {
          const l = u || e;
          t ? o(t) : r ? r(l) : n(void 0, l, i);
        });
      }
    }
    runSync(e, t) {
      let n,
        u = !1;
      return (
        this.run(e, t, function (e, t) {
          au(e), (n = t), (u = !0);
        }),
        _u("runSync", "run", u),
        n
      );
    }
    stringify(e, t) {
      this.freeze();
      const n = Pu(t),
        u = this.compiler || this.Compiler;
      return xu("stringify", u), Bu(e), u(e, n);
    }
    use(e) {
      const t = this.attachers,
        n = this.namespace;
      if ((Su("use", this.frozen), null === e || void 0 === e));
      else if ("function" === typeof e) {
        for (
          var u = arguments.length, r = new Array(u > 1 ? u - 1 : 0), o = 1;
          o < u;
          o++
        )
          r[o - 1] = arguments[o];
        s(e, r);
      } else {
        if ("object" !== typeof e)
          throw new TypeError("Expected usable value, not `" + e + "`");
        Array.isArray(e) ? a(e) : l(e);
      }
      return this;
      function i(e) {
        if ("function" === typeof e) s(e, []);
        else {
          if ("object" !== typeof e)
            throw new TypeError("Expected usable value, not `" + e + "`");
          if (Array.isArray(e)) {
            const [t, ...n] = e;
            s(t, n);
          } else l(e);
        }
      }
      function l(e) {
        if (!("plugins" in e) && !("settings" in e))
          throw new Error(
            "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
          );
        a(e.plugins),
          e.settings && (n.settings = su(!0, n.settings, e.settings));
      }
      function a(e) {
        let t = -1;
        if (null === e || void 0 === e);
        else {
          if (!Array.isArray(e))
            throw new TypeError("Expected a list of plugins, not `" + e + "`");
          for (; ++t < e.length; ) {
            i(e[t]);
          }
        }
      }
      function s(e, n) {
        let u = -1,
          r = -1;
        for (; ++u < t.length; )
          if (t[u][0] === e) {
            r = u;
            break;
          }
        if (-1 === r) t.push([e, ...n]);
        else if (n.length > 0) {
          let [u, ...o] = n;
          const i = t[r][1];
          cu(i) && cu(u) && (u = su(!0, i, u)), (t[r] = [e, u, ...o]);
        }
      }
    }
  }
  const wu = new Au().freeze();
  function ku(e, t) {
    if ("function" !== typeof t)
      throw new TypeError("Cannot `" + e + "` without `parser`");
  }
  function xu(e, t) {
    if ("function" !== typeof t)
      throw new TypeError("Cannot `" + e + "` without `compiler`");
  }
  function Su(e, t) {
    if (t)
      throw new Error(
        "Cannot call `" +
          e +
          "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
      );
  }
  function Bu(e) {
    if (!cu(e) || "string" !== typeof e.type)
      throw new TypeError("Expected node, got `" + e + "`");
  }
  function _u(e, t, n) {
    if (!n)
      throw new Error("`" + e + "` finished async. Use `" + t + "` instead");
  }
  function Pu(e) {
    return (function (e) {
      return Boolean(
        e && "object" === typeof e && "message" in e && "messages" in e
      );
    })(e)
      ? e
      : new yu(e);
  }
  const Tu = [],
    Ou = { allowDangerousHtml: !0 },
    Iu = /^(https?|ircs?|mailto|xmpp)$/i,
    Nu = [
      { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
      {
        from: "allowDangerousHtml",
        id: "remove-buggy-html-in-markdown-parser",
      },
      {
        from: "allowNode",
        id: "replace-allownode-allowedtypes-and-disallowedtypes",
        to: "allowElement",
      },
      {
        from: "allowedTypes",
        id: "replace-allownode-allowedtypes-and-disallowedtypes",
        to: "allowedElements",
      },
      { from: "className", id: "remove-classname" },
      {
        from: "disallowedTypes",
        id: "replace-allownode-allowedtypes-and-disallowedtypes",
        to: "disallowedElements",
      },
      { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
      { from: "includeElementIndex", id: "#remove-includeelementindex" },
      {
        from: "includeNodeIndex",
        id: "change-includenodeindex-to-includeelementindex",
      },
      { from: "linkTarget", id: "remove-linktarget" },
      {
        from: "plugins",
        id: "change-plugins-to-remarkplugins",
        to: "remarkPlugins",
      },
      { from: "rawSourcePos", id: "#remove-rawsourcepos" },
      {
        from: "renderers",
        id: "change-renderers-to-components",
        to: "components",
      },
      { from: "source", id: "change-source-to-children", to: "children" },
      { from: "sourcePos", id: "#remove-sourcepos" },
      {
        from: "transformImageUri",
        id: "#add-urltransform",
        to: "urlTransform",
      },
      { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" },
    ];
  function Lu(e) {
    const t = Ru(e),
      n = zu(e);
    return Mu(t.runSync(t.parse(n), n), e);
  }
  function Ru(e) {
    const t = e.rehypePlugins || Tu,
      n = e.remarkPlugins || Tu,
      u = e.remarkRehypeOptions ? h(h({}, e.remarkRehypeOptions), Ou) : Ou;
    return wu().use(bn).use(n).use(lu, u).use(t);
  }
  function zu(e) {
    const t = e.children || "",
      n = new yu();
    return "string" === typeof t && (n.value = t), n;
  }
  function Mu(e, t) {
    const n = t.allowedElements,
      u = t.allowElement,
      r = t.components,
      o = t.disallowedElements,
      i = t.skipHtml,
      a = t.unwrapDisallowed,
      s = t.urlTransform || ju;
    for (const l of Nu)
      Object.hasOwn(t, l.from) && m((l.from, l.to && l.to, l.id));
    return (
      Wn(e, function (e, t, r) {
        if ("raw" === e.type && r && "number" === typeof t)
          return (
            i
              ? r.children.splice(t, 1)
              : (r.children[t] = { type: "text", value: e.value }),
            t
          );
        if ("element" === e.type) {
          let t;
          for (t in xe)
            if (Object.hasOwn(xe, t) && Object.hasOwn(e.properties, t)) {
              const n = e.properties[t],
                u = xe[t];
              (null === u || u.includes(e.tagName)) &&
                (e.properties[t] = s(String(n || ""), t, e));
            }
        }
        if ("element" === e.type) {
          let i = n ? !n.includes(e.tagName) : !!o && o.includes(e.tagName);
          if (
            (!i && u && "number" === typeof t && (i = !u(e, t, r)),
            i && r && "number" === typeof t)
          )
            return (
              a && e.children
                ? r.children.splice(t, 1, ...e.children)
                : r.children.splice(t, 1),
              t
            );
        }
      }),
      ge(e, {
        Fragment: l.Fragment,
        components: r,
        ignoreInvalidStyle: !0,
        jsx: l.jsx,
        jsxs: l.jsxs,
        passKeys: !0,
        passNode: !0,
      })
    );
  }
  function ju(e) {
    const t = e.indexOf(":"),
      n = e.indexOf("?"),
      u = e.indexOf("#"),
      r = e.indexOf("/");
    return -1 === t ||
      (-1 !== r && t > r) ||
      (-1 !== n && t > n) ||
      (-1 !== u && t > u) ||
      Iu.test(e.slice(0, t))
      ? e
      : "";
  }
  function Uu(e) {
    return (0, l.jsx)("section", {
      className: "suggested-recipe-container",
      children: (0, l.jsx)(Lu, { children: e.recipe }),
    });
  }
  function Hu(e) {
    let { ingredients: t, toggleRecipeShown: n } = e;
    const u = t.map((e) => (0, l.jsx)("li", { children: e }, e));
    return (0, l.jsxs)("section", {
      children: [
        (0, l.jsxs)("div", {
          class: "ingredients-showup",
          children: [
            (0, l.jsx)("h3", {
              children: "\u4f60\u624b\u5934\u7684\u98df\u6750:",
            }),
            (0, l.jsx)("ul", {
              className: "ingredients-list",
              "aria-live": "polite",
              children: u,
            }),
          ],
        }),
        u.length > 3 &&
          (0, l.jsxs)("div", {
            className: "get-recipe-container",
            children: [
              (0, l.jsxs)("div", {
                children: [
                  (0, l.jsx)("h3", {
                    children: "\u51c6\u5907\u597d\u4e86\u5417?",
                  }),
                  (0, l.jsx)("p", {
                    children:
                      "\u7528\u7ed9\u51fa\u7684\u98df\u6750\u751f\u6210\u4e00\u4efd\u7f8e\u5473\u7684\u98df\u8c31.",
                  }),
                ],
              }),
              (0, l.jsx)("button", {
                onClick: n,
                children: "\u751f\u6210\u98df\u8c31",
              }),
            ],
          }),
      ],
    });
  }
  function qu(e, t, n, u, r) {
    if ("m" === u) throw new TypeError("Private method is not writable");
    if ("a" === u && !r)
      throw new TypeError("Private accessor was defined without a setter");
    if ("function" === typeof t ? e !== t || !r : !t.has(e))
      throw new TypeError(
        "Cannot write private member to an object whose class did not declare it"
      );
    return "a" === u ? r.call(e, n) : r ? (r.value = n) : t.set(e, n), n;
  }
  function Vu(e, t, n, u) {
    if ("a" === n && !u)
      throw new TypeError("Private accessor was defined without a getter");
    if ("function" === typeof t ? e !== t || !u : !t.has(e))
      throw new TypeError(
        "Cannot read private member from an object whose class did not declare it"
      );
    return "m" === n ? u : "a" === n ? u.call(e) : u ? u.value : t.get(e);
  }
  let Wu = function () {
    const { crypto: e } = globalThis;
    if (null !== e && void 0 !== e && e.randomUUID)
      return (Wu = e.randomUUID.bind(e)), e.randomUUID();
    const t = new Uint8Array(1),
      n = e ? () => e.getRandomValues(t)[0] : () => (255 * Math.random()) & 255;
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) =>
      (+e ^ (n() & (15 >> (+e / 4)))).toString(16)
    );
  };
  function $u(e) {
    return (
      "object" === typeof e &&
      null !== e &&
      (("name" in e && "AbortError" === e.name) ||
        ("message" in e &&
          String(e.message).includes("FetchRequestCanceledException")))
    );
  }
  const Qu = (e) => {
    if (e instanceof Error) return e;
    if ("object" === typeof e && null !== e) {
      try {
        if ("[object Error]" === Object.prototype.toString.call(e)) {
          const t = new Error(e.message, e.cause ? { cause: e.cause } : {});
          return (
            e.stack && (t.stack = e.stack),
            e.cause && !t.cause && (t.cause = e.cause),
            e.name && (t.name = e.name),
            t
          );
        }
      } catch (t) {}
      try {
        return new Error(JSON.stringify(e));
      } catch (n) {}
    }
    return new Error(e);
  };
  class Ku extends Error {}
  class Xu extends Ku {
    constructor(e, t, n, u) {
      super("".concat(Xu.makeMessage(e, t, n))),
        (this.status = e),
        (this.headers = u),
        (this.requestID =
          null === u || void 0 === u ? void 0 : u.get("x-request-id")),
        (this.error = t);
      const r = t;
      (this.code = null === r || void 0 === r ? void 0 : r.code),
        (this.param = null === r || void 0 === r ? void 0 : r.param),
        (this.type = null === r || void 0 === r ? void 0 : r.type);
    }
    static makeMessage(e, t, n) {
      const u =
        null !== t && void 0 !== t && t.message
          ? "string" === typeof t.message
            ? t.message
            : JSON.stringify(t.message)
          : t
          ? JSON.stringify(t)
          : n;
      return e && u
        ? "".concat(e, " ").concat(u)
        : e
        ? "".concat(e, " status code (no body)")
        : u || "(no status code or body)";
    }
    static generate(e, t, n, u) {
      if (!e || !u) return new Ju({ message: n, cause: Qu(t) });
      const r = null === t || void 0 === t ? void 0 : t.error;
      return 400 === e
        ? new Zu(e, r, n, u)
        : 401 === e
        ? new er(e, r, n, u)
        : 403 === e
        ? new tr(e, r, n, u)
        : 404 === e
        ? new nr(e, r, n, u)
        : 409 === e
        ? new ur(e, r, n, u)
        : 422 === e
        ? new rr(e, r, n, u)
        : 429 === e
        ? new or(e, r, n, u)
        : e >= 500
        ? new ir(e, r, n, u)
        : new Xu(e, r, n, u);
    }
  }
  class Yu extends Xu {
    constructor() {
      let { message: e } =
        arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      super(void 0, void 0, e || "Request was aborted.", void 0);
    }
  }
  class Ju extends Xu {
    constructor(e) {
      let { message: t, cause: n } = e;
      super(void 0, void 0, t || "Connection error.", void 0),
        n && (this.cause = n);
    }
  }
  class Gu extends Ju {
    constructor() {
      let { message: e } =
        arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      super({ message: null !== e && void 0 !== e ? e : "Request timed out." });
    }
  }
  class Zu extends Xu {}
  class er extends Xu {}
  class tr extends Xu {}
  class nr extends Xu {}
  class ur extends Xu {}
  class rr extends Xu {}
  class or extends Xu {}
  class ir extends Xu {}
  class lr extends Ku {
    constructor() {
      super("Could not parse response content as the length limit was reached");
    }
  }
  class ar extends Ku {
    constructor() {
      super(
        "Could not parse response content as the request was rejected by the content filter"
      );
    }
  }
  class sr extends Error {
    constructor(e) {
      super(e);
    }
  }
  const cr = /^[a-z][a-z0-9+.-]*:/i;
  let dr = (e) => ((dr = Array.isArray), dr(e)),
    fr = dr;
  function pr(e) {
    return "object" !== typeof e ? {} : null !== e && void 0 !== e ? e : {};
  }
  function hr(e) {
    return null != e && "object" === typeof e && !Array.isArray(e);
  }
  const Dr = (e) => new Promise((t) => setTimeout(t, e)),
    mr = "6.18.0";
  const gr = () => {
    const e =
      "undefined" !== typeof Deno && null != Deno.build
        ? "deno"
        : "undefined" !== typeof EdgeRuntime
        ? "edge"
        : "[object process]" ===
          Object.prototype.toString.call(
            "undefined" !== typeof globalThis.process ? globalThis.process : 0
          )
        ? "node"
        : "unknown";
    var t, n, u, r, o;
    if ("deno" === e)
      return {
        "X-Stainless-Lang": "js",
        "X-Stainless-Package-Version": mr,
        "X-Stainless-OS": vr(Deno.build.os),
        "X-Stainless-Arch": yr(Deno.build.arch),
        "X-Stainless-Runtime": "deno",
        "X-Stainless-Runtime-Version":
          "string" === typeof Deno.version
            ? Deno.version
            : null !==
                (t =
                  null === (n = Deno.version) || void 0 === n
                    ? void 0
                    : n.deno) && void 0 !== t
            ? t
            : "unknown",
      };
    if ("undefined" !== typeof EdgeRuntime)
      return {
        "X-Stainless-Lang": "js",
        "X-Stainless-Package-Version": mr,
        "X-Stainless-OS": "Unknown",
        "X-Stainless-Arch": "other:".concat(EdgeRuntime),
        "X-Stainless-Runtime": "edge",
        "X-Stainless-Runtime-Version": globalThis.process.version,
      };
    if ("node" === e)
      return {
        "X-Stainless-Lang": "js",
        "X-Stainless-Package-Version": mr,
        "X-Stainless-OS": vr(
          null !== (u = globalThis.process.platform) && void 0 !== u
            ? u
            : "unknown"
        ),
        "X-Stainless-Arch": yr(
          null !== (r = globalThis.process.arch) && void 0 !== r ? r : "unknown"
        ),
        "X-Stainless-Runtime": "node",
        "X-Stainless-Runtime-Version":
          null !== (o = globalThis.process.version) && void 0 !== o
            ? o
            : "unknown",
      };
    const i = (function () {
      if ("undefined" === typeof navigator || !navigator) return null;
      const e = [
        { key: "edge", pattern: /Edge(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
        { key: "ie", pattern: /MSIE(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
        { key: "ie", pattern: /Trident(?:.*rv\:(\d+)\.(\d+)(?:\.(\d+))?)?/ },
        { key: "chrome", pattern: /Chrome(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
        { key: "firefox", pattern: /Firefox(?:\W+(\d+)\.(\d+)(?:\.(\d+))?)?/ },
        {
          key: "safari",
          pattern:
            /(?:Version\W+(\d+)\.(\d+)(?:\.(\d+))?)?(?:\W+Mobile\S*)?\W+Safari/,
        },
      ];
      for (const { key: t, pattern: n } of e) {
        const e = n.exec(navigator.userAgent);
        if (e) {
          const n = e[1] || 0,
            u = e[2] || 0,
            r = e[3] || 0;
          return {
            browser: t,
            version: "".concat(n, ".").concat(u, ".").concat(r),
          };
        }
      }
      return null;
    })();
    return i
      ? {
          "X-Stainless-Lang": "js",
          "X-Stainless-Package-Version": mr,
          "X-Stainless-OS": "Unknown",
          "X-Stainless-Arch": "unknown",
          "X-Stainless-Runtime": "browser:".concat(i.browser),
          "X-Stainless-Runtime-Version": i.version,
        }
      : {
          "X-Stainless-Lang": "js",
          "X-Stainless-Package-Version": mr,
          "X-Stainless-OS": "Unknown",
          "X-Stainless-Arch": "unknown",
          "X-Stainless-Runtime": "unknown",
          "X-Stainless-Runtime-Version": "unknown",
        };
  };
  const yr = (e) =>
      "x32" === e
        ? "x32"
        : "x86_64" === e || "x64" === e
        ? "x64"
        : "arm" === e
        ? "arm"
        : "aarch64" === e || "arm64" === e
        ? "arm64"
        : e
        ? "other:".concat(e)
        : "unknown",
    vr = (e) =>
      (e = e.toLowerCase()).includes("ios")
        ? "iOS"
        : "android" === e
        ? "Android"
        : "darwin" === e
        ? "MacOS"
        : "win32" === e
        ? "Windows"
        : "freebsd" === e
        ? "FreeBSD"
        : "openbsd" === e
        ? "OpenBSD"
        : "linux" === e
        ? "Linux"
        : e
        ? "Other:".concat(e)
        : "Unknown";
  let Fr;
  function Cr() {
    const e = globalThis.ReadableStream;
    if ("undefined" === typeof e)
      throw new Error(
        "`ReadableStream` is not defined as a global; You will need to polyfill it, `globalThis.ReadableStream = ReadableStream`"
      );
    for (var t = arguments.length, n = new Array(t), u = 0; u < t; u++)
      n[u] = arguments[u];
    return new e(...n);
  }
  function Er(e) {
    let t =
      Symbol.asyncIterator in e
        ? e[Symbol.asyncIterator]()
        : e[Symbol.iterator]();
    return Cr({
      start() {},
      async pull(e) {
        const { done: n, value: u } = await t.next();
        n ? e.close() : e.enqueue(u);
      },
      async cancel() {
        var e;
        await (null === (e = t.return) || void 0 === e ? void 0 : e.call(t));
      },
    });
  }
  function br(e) {
    if (e[Symbol.asyncIterator]) return e;
    const t = e.getReader();
    return {
      async next() {
        try {
          const e = await t.read();
          return null !== e && void 0 !== e && e.done && t.releaseLock(), e;
        } catch (e) {
          throw (t.releaseLock(), e);
        }
      },
      async return() {
        const e = t.cancel();
        return t.releaseLock(), await e, { done: !0, value: void 0 };
      },
      [Symbol.asyncIterator]() {
        return this;
      },
    };
  }
  const Ar = (e) => {
      let { headers: t, body: n } = e;
      return {
        bodyHeaders: { "content-type": "application/json" },
        body: JSON.stringify(n),
      };
    },
    wr = "RFC3986",
    kr = (e) => String(e),
    xr = { RFC1738: (e) => String(e).replace(/%20/g, "+"), RFC3986: kr },
    Sr = "RFC1738";
  let Br = (e, t) => {
    var n;
    return (
      (Br =
        null !== (n = Object.hasOwn) && void 0 !== n
          ? n
          : Function.prototype.call.bind(Object.prototype.hasOwnProperty)),
      Br(e, t)
    );
  };
  const _r = (() => {
    const e = [];
    for (let t = 0; t < 256; ++t)
      e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
    return e;
  })();
  const Pr = 1024;
  function Tr(e, t) {
    if (dr(e)) {
      const n = [];
      for (let u = 0; u < e.length; u += 1) n.push(t(e[u]));
      return n;
    }
    return t(e);
  }
  const Or = {
      brackets: (e) => String(e) + "[]",
      comma: "comma",
      indices: (e, t) => String(e) + "[" + t + "]",
      repeat: (e) => String(e),
    },
    Ir = function (e, t) {
      Array.prototype.push.apply(e, dr(t) ? t : [t]);
    };
  let Nr;
  const Lr = {
    addQueryPrefix: !1,
    allowDots: !1,
    allowEmptyArrays: !1,
    arrayFormat: "indices",
    charset: "utf-8",
    charsetSentinel: !1,
    delimiter: "&",
    encode: !0,
    encodeDotInKeys: !1,
    encoder: (e, t, n, u, r) => {
      if (0 === e.length) return e;
      let o = e;
      if (
        ("symbol" === typeof e
          ? (o = Symbol.prototype.toString.call(e))
          : "string" !== typeof e && (o = String(e)),
        "iso-8859-1" === n)
      )
        return escape(o).replace(/%u[0-9a-f]{4}/gi, function (e) {
          return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
        });
      let i = "";
      for (let l = 0; l < o.length; l += Pr) {
        const e = o.length >= Pr ? o.slice(l, l + Pr) : o,
          t = [];
        for (let n = 0; n < e.length; ++n) {
          let u = e.charCodeAt(n);
          45 === u ||
          46 === u ||
          95 === u ||
          126 === u ||
          (u >= 48 && u <= 57) ||
          (u >= 65 && u <= 90) ||
          (u >= 97 && u <= 122) ||
          (r === Sr && (40 === u || 41 === u))
            ? (t[t.length] = e.charAt(n))
            : u < 128
            ? (t[t.length] = _r[u])
            : u < 2048
            ? (t[t.length] = _r[192 | (u >> 6)] + _r[128 | (63 & u)])
            : u < 55296 || u >= 57344
            ? (t[t.length] =
                _r[224 | (u >> 12)] +
                _r[128 | ((u >> 6) & 63)] +
                _r[128 | (63 & u)])
            : ((n += 1),
              (u = 65536 + (((1023 & u) << 10) | (1023 & e.charCodeAt(n)))),
              (t[t.length] =
                _r[240 | (u >> 18)] +
                _r[128 | ((u >> 12) & 63)] +
                _r[128 | ((u >> 6) & 63)] +
                _r[128 | (63 & u)]));
        }
        i += t.join("");
      }
      return i;
    },
    encodeValuesOnly: !1,
    format: wr,
    formatter: kr,
    indices: !1,
    serializeDate: (e) =>
      (null !== Nr && void 0 !== Nr
        ? Nr
        : (Nr = Function.prototype.call.bind(Date.prototype.toISOString)))(e),
    skipNulls: !1,
    strictNullHandling: !1,
  };
  const Rr = {};
  function zr(e, t, n, u, r, o, i, l, a, s, c, d, f, p, h, D, m, g) {
    let y = e,
      v = g,
      F = 0,
      C = !1;
    for (; void 0 !== (v = v.get(Rr)) && !C; ) {
      const t = v.get(e);
      if (((F += 1), "undefined" !== typeof t)) {
        if (t === F) throw new RangeError("Cyclic object value");
        C = !0;
      }
      "undefined" === typeof v.get(Rr) && (F = 0);
    }
    if (
      ("function" === typeof s
        ? (y = s(t, y))
        : y instanceof Date
        ? (y = null === f || void 0 === f ? void 0 : f(y))
        : "comma" === n &&
          dr(y) &&
          (y = Tr(y, function (e) {
            return e instanceof Date
              ? null === f || void 0 === f
                ? void 0
                : f(e)
              : e;
          })),
      null === y)
    ) {
      if (o) return a && !D ? a(t, Lr.encoder, m, "key", p) : t;
      y = "";
    }
    if (
      "string" === typeof (E = y) ||
      "number" === typeof E ||
      "boolean" === typeof E ||
      "symbol" === typeof E ||
      "bigint" === typeof E ||
      (function (e) {
        return (
          !(!e || "object" !== typeof e) &&
          !!(
            e.constructor &&
            e.constructor.isBuffer &&
            e.constructor.isBuffer(e)
          )
        );
      })(y)
    ) {
      if (a) {
        const e = D ? t : a(t, Lr.encoder, m, "key", p);
        return [
          (null === h || void 0 === h ? void 0 : h(e)) +
            "=" +
            (null === h || void 0 === h
              ? void 0
              : h(a(y, Lr.encoder, m, "value", p))),
        ];
      }
      return [
        (null === h || void 0 === h ? void 0 : h(t)) +
          "=" +
          (null === h || void 0 === h ? void 0 : h(String(y))),
      ];
    }
    var E;
    const b = [];
    if ("undefined" === typeof y) return b;
    let A;
    if ("comma" === n && dr(y))
      D && a && (y = Tr(y, a)),
        (A = [{ value: y.length > 0 ? y.join(",") || null : void 0 }]);
    else if (dr(s)) A = s;
    else {
      const e = Object.keys(y);
      A = c ? e.sort(c) : e;
    }
    const w = l ? String(t).replace(/\./g, "%2E") : String(t),
      k = u && dr(y) && 1 === y.length ? w + "[]" : w;
    if (r && dr(y) && 0 === y.length) return k + "[]";
    for (let x = 0; x < A.length; ++x) {
      const t = A[x],
        v =
          "object" === typeof t && "undefined" !== typeof t.value
            ? t.value
            : y[t];
      if (i && null === v) continue;
      const C = d && l ? t.replace(/\./g, "%2E") : t,
        E = dr(y)
          ? "function" === typeof n
            ? n(k, C)
            : k
          : k + (d ? "." + C : "[" + C + "]");
      g.set(e, F);
      const w = new WeakMap();
      w.set(Rr, g),
        Ir(
          b,
          zr(
            v,
            E,
            n,
            u,
            r,
            o,
            i,
            l,
            "comma" === n && D && dr(y) ? null : a,
            s,
            c,
            d,
            f,
            p,
            h,
            D,
            m,
            w
          )
        );
    }
    return b;
  }
  function Mr(e) {
    let t = e;
    const n = (function () {
      let e =
        arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lr;
      if (
        "undefined" !== typeof e.allowEmptyArrays &&
        "boolean" !== typeof e.allowEmptyArrays
      )
        throw new TypeError(
          "`allowEmptyArrays` option can only be `true` or `false`, when provided"
        );
      if (
        "undefined" !== typeof e.encodeDotInKeys &&
        "boolean" !== typeof e.encodeDotInKeys
      )
        throw new TypeError(
          "`encodeDotInKeys` option can only be `true` or `false`, when provided"
        );
      if (
        null !== e.encoder &&
        "undefined" !== typeof e.encoder &&
        "function" !== typeof e.encoder
      )
        throw new TypeError("Encoder has to be a function.");
      const t = e.charset || Lr.charset;
      if (
        "undefined" !== typeof e.charset &&
        "utf-8" !== e.charset &&
        "iso-8859-1" !== e.charset
      )
        throw new TypeError(
          "The charset option must be either utf-8, iso-8859-1, or undefined"
        );
      let n = wr;
      if ("undefined" !== typeof e.format) {
        if (!Br(xr, e.format))
          throw new TypeError("Unknown format option provided.");
        n = e.format;
      }
      const u = xr[n];
      let r,
        o = Lr.filter;
      if (
        (("function" === typeof e.filter || dr(e.filter)) && (o = e.filter),
        (r =
          e.arrayFormat && e.arrayFormat in Or
            ? e.arrayFormat
            : "indices" in e
            ? e.indices
              ? "indices"
              : "repeat"
            : Lr.arrayFormat),
        "commaRoundTrip" in e && "boolean" !== typeof e.commaRoundTrip)
      )
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      const i =
        "undefined" === typeof e.allowDots
          ? !0 === !!e.encodeDotInKeys || Lr.allowDots
          : !!e.allowDots;
      return {
        addQueryPrefix:
          "boolean" === typeof e.addQueryPrefix
            ? e.addQueryPrefix
            : Lr.addQueryPrefix,
        allowDots: i,
        allowEmptyArrays:
          "boolean" === typeof e.allowEmptyArrays
            ? !!e.allowEmptyArrays
            : Lr.allowEmptyArrays,
        arrayFormat: r,
        charset: t,
        charsetSentinel:
          "boolean" === typeof e.charsetSentinel
            ? e.charsetSentinel
            : Lr.charsetSentinel,
        commaRoundTrip: !!e.commaRoundTrip,
        delimiter:
          "undefined" === typeof e.delimiter ? Lr.delimiter : e.delimiter,
        encode: "boolean" === typeof e.encode ? e.encode : Lr.encode,
        encodeDotInKeys:
          "boolean" === typeof e.encodeDotInKeys
            ? e.encodeDotInKeys
            : Lr.encodeDotInKeys,
        encoder: "function" === typeof e.encoder ? e.encoder : Lr.encoder,
        encodeValuesOnly:
          "boolean" === typeof e.encodeValuesOnly
            ? e.encodeValuesOnly
            : Lr.encodeValuesOnly,
        filter: o,
        format: n,
        formatter: u,
        serializeDate:
          "function" === typeof e.serializeDate
            ? e.serializeDate
            : Lr.serializeDate,
        skipNulls:
          "boolean" === typeof e.skipNulls ? e.skipNulls : Lr.skipNulls,
        sort: "function" === typeof e.sort ? e.sort : null,
        strictNullHandling:
          "boolean" === typeof e.strictNullHandling
            ? e.strictNullHandling
            : Lr.strictNullHandling,
      };
    })(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {});
    let u, r;
    "function" === typeof n.filter
      ? ((r = n.filter), (t = r("", t)))
      : dr(n.filter) && ((r = n.filter), (u = r));
    const o = [];
    if ("object" !== typeof t || null === t) return "";
    const i = Or[n.arrayFormat],
      l = "comma" === i && n.commaRoundTrip;
    u || (u = Object.keys(t)), n.sort && u.sort(n.sort);
    const a = new WeakMap();
    for (let d = 0; d < u.length; ++d) {
      const e = u[d];
      (n.skipNulls && null === t[e]) ||
        Ir(
          o,
          zr(
            t[e],
            e,
            i,
            l,
            n.allowEmptyArrays,
            n.strictNullHandling,
            n.skipNulls,
            n.encodeDotInKeys,
            n.encode ? n.encoder : null,
            n.filter,
            n.sort,
            n.allowDots,
            n.serializeDate,
            n.format,
            n.formatter,
            n.encodeValuesOnly,
            n.charset,
            a
          )
        );
    }
    const s = o.join(n.delimiter);
    let c = !0 === n.addQueryPrefix ? "?" : "";
    return (
      n.charsetSentinel &&
        ("iso-8859-1" === n.charset
          ? (c += "utf8=%26%2310003%3B&")
          : (c += "utf8=%E2%9C%93&")),
      s.length > 0 ? c + s : ""
    );
  }
  function jr(e) {
    var t,
      n,
      u,
      r = 2;
    for (
      "undefined" != typeof Symbol &&
      ((n = Symbol.asyncIterator), (u = Symbol.iterator));
      r--;

    ) {
      if (n && null != (t = e[n])) return t.call(e);
      if (u && null != (t = e[u])) return new Ur(t.call(e));
      (n = "@@asyncIterator"), (u = "@@iterator");
    }
    throw new TypeError("Object is not async iterable");
  }
  function Ur(e) {
    function t(e) {
      if (Object(e) !== e)
        return Promise.reject(new TypeError(e + " is not an object."));
      var t = e.done;
      return Promise.resolve(e.value).then(function (e) {
        return { value: e, done: t };
      });
    }
    return (
      (Ur = function (e) {
        (this.s = e), (this.n = e.next);
      }),
      (Ur.prototype = {
        s: null,
        n: null,
        next: function () {
          return t(this.n.apply(this.s, arguments));
        },
        return: function (e) {
          var n = this.s.return;
          return void 0 === n
            ? Promise.resolve({ value: e, done: !0 })
            : t(n.apply(this.s, arguments));
        },
        throw: function (e) {
          var n = this.s.return;
          return void 0 === n
            ? Promise.reject(e)
            : t(n.apply(this.s, arguments));
        },
      }),
      new Ur(e)
    );
  }
  function Hr(e, t) {
    (this.v = e), (this.k = t);
  }
  function qr(e) {
    return new Hr(e, 0);
  }
  function Vr(e) {
    return function () {
      return new Wr(e.apply(this, arguments));
    };
  }
  function Wr(e) {
    var t, n;
    function u(t, n) {
      try {
        var o = e[t](n),
          i = o.value,
          l = i instanceof Hr;
        Promise.resolve(l ? i.v : i).then(
          function (n) {
            if (l) {
              var a = "return" === t ? "return" : "next";
              if (!i.k || n.done) return u(a, n);
              n = e[a](n).value;
            }
            r(o.done ? "return" : "normal", n);
          },
          function (e) {
            u("throw", e);
          }
        );
      } catch (e) {
        r("throw", e);
      }
    }
    function r(e, r) {
      switch (e) {
        case "return":
          t.resolve({ value: r, done: !0 });
          break;
        case "throw":
          t.reject(r);
          break;
        default:
          t.resolve({ value: r, done: !1 });
      }
      (t = t.next) ? u(t.key, t.arg) : (n = null);
    }
    (this._invoke = function (e, r) {
      return new Promise(function (o, i) {
        var l = { key: e, arg: r, resolve: o, reject: i, next: null };
        n ? (n = n.next = l) : ((t = n = l), u(e, r));
      });
    }),
      "function" != typeof e.return && (this.return = void 0);
  }
  let $r, Qr;
  function Kr(e) {
    let t;
    return (
      null !== $r && void 0 !== $r
        ? $r
        : ((t = new globalThis.TextEncoder()), ($r = t.encode.bind(t)))
    )(e);
  }
  function Xr(e) {
    let t;
    return (
      null !== Qr && void 0 !== Qr
        ? Qr
        : ((t = new globalThis.TextDecoder()), (Qr = t.decode.bind(t)))
    )(e);
  }
  var Yr, Jr;
  (Wr.prototype[
    ("function" == typeof Symbol && Symbol.asyncIterator) || "@@asyncIterator"
  ] = function () {
    return this;
  }),
    (Wr.prototype.next = function (e) {
      return this._invoke("next", e);
    }),
    (Wr.prototype.throw = function (e) {
      return this._invoke("throw", e);
    }),
    (Wr.prototype.return = function (e) {
      return this._invoke("return", e);
    });
  class Gr {
    constructor() {
      Yr.set(this, void 0),
        Jr.set(this, void 0),
        qu(this, Yr, new Uint8Array(), "f"),
        qu(this, Jr, null, "f");
    }
    decode(e) {
      if (null == e) return [];
      const t =
        e instanceof ArrayBuffer
          ? new Uint8Array(e)
          : "string" === typeof e
          ? Kr(e)
          : e;
      qu(
        this,
        Yr,
        (function (e) {
          let t = 0;
          for (const r of e) t += r.length;
          const n = new Uint8Array(t);
          let u = 0;
          for (const r of e) n.set(r, u), (u += r.length);
          return n;
        })([Vu(this, Yr, "f"), t]),
        "f"
      );
      const n = [];
      let u;
      for (; null != (u = Zr(Vu(this, Yr, "f"), Vu(this, Jr, "f"))); ) {
        if (u.carriage && null == Vu(this, Jr, "f")) {
          qu(this, Jr, u.index, "f");
          continue;
        }
        if (
          null != Vu(this, Jr, "f") &&
          (u.index !== Vu(this, Jr, "f") + 1 || u.carriage)
        ) {
          n.push(Xr(Vu(this, Yr, "f").subarray(0, Vu(this, Jr, "f") - 1))),
            qu(this, Yr, Vu(this, Yr, "f").subarray(Vu(this, Jr, "f")), "f"),
            qu(this, Jr, null, "f");
          continue;
        }
        const e = null !== Vu(this, Jr, "f") ? u.preceding - 1 : u.preceding,
          t = Xr(Vu(this, Yr, "f").subarray(0, e));
        n.push(t),
          qu(this, Yr, Vu(this, Yr, "f").subarray(u.index), "f"),
          qu(this, Jr, null, "f");
      }
      return n;
    }
    flush() {
      return Vu(this, Yr, "f").length ? this.decode("\n") : [];
    }
  }
  function Zr(e, t) {
    for (let n = null !== t && void 0 !== t ? t : 0; n < e.length; n++) {
      if (10 === e[n]) return { preceding: n, index: n + 1, carriage: !1 };
      if (13 === e[n]) return { preceding: n, index: n + 1, carriage: !0 };
    }
    return null;
  }
  function eo(e) {
    for (let t = 0; t < e.length - 1; t++) {
      if (10 === e[t] && 10 === e[t + 1]) return t + 2;
      if (13 === e[t] && 13 === e[t + 1]) return t + 2;
      if (
        13 === e[t] &&
        10 === e[t + 1] &&
        t + 3 < e.length &&
        13 === e[t + 2] &&
        10 === e[t + 3]
      )
        return t + 4;
    }
    return -1;
  }
  (Yr = new WeakMap()),
    (Jr = new WeakMap()),
    (Gr.NEWLINE_CHARS = new Set(["\n", "\r"])),
    (Gr.NEWLINE_REGEXP = /\r\n|[\n\r]/g);
  const to = { off: 0, error: 200, warn: 300, info: 400, debug: 500 },
    no = (e, t, n) => {
      var u, r;
      if (e)
        return (
          (u = to),
          (r = e),
          Object.prototype.hasOwnProperty.call(u, r)
            ? e
            : void lo(n).warn(
                ""
                  .concat(t, " was set to ")
                  .concat(JSON.stringify(e), ", expected one of ")
                  .concat(JSON.stringify(Object.keys(to)))
              )
        );
    };
  function uo() {}
  function ro(e, t, n) {
    return !t || to[e] > to[n] ? uo : t[e].bind(t);
  }
  const oo = { error: uo, warn: uo, info: uo, debug: uo };
  let io = new WeakMap();
  function lo(e) {
    var t;
    const n = e.logger,
      u = null !== (t = e.logLevel) && void 0 !== t ? t : "off";
    if (!n) return oo;
    const r = io.get(n);
    if (r && r[0] === u) return r[1];
    const o = {
      error: ro("error", n, u),
      warn: ro("warn", n, u),
      info: ro("info", n, u),
      debug: ro("debug", n, u),
    };
    return io.set(n, [u, o]), o;
  }
  const ao = (e) => (
    e.options && ((e.options = h({}, e.options)), delete e.options.headers),
    e.headers &&
      (e.headers = Object.fromEntries(
        (e.headers instanceof Headers
          ? [...e.headers]
          : Object.entries(e.headers)
        ).map((e) => {
          let [t, n] = e;
          return [
            t,
            "authorization" === t.toLowerCase() ||
            "cookie" === t.toLowerCase() ||
            "set-cookie" === t.toLowerCase()
              ? "***"
              : n,
          ];
        })
      )),
    "retryOfRequestLogID" in e &&
      (e.retryOfRequestLogID && (e.retryOf = e.retryOfRequestLogID),
      delete e.retryOfRequestLogID),
    e
  );
  var so, co, fo;
  class po {
    constructor(e, t, n) {
      (this.iterator = e),
        so.set(this, void 0),
        (this.controller = t),
        qu(this, so, n, "f");
    }
    static fromSSEResponse(e, t, n) {
      let u = !1;
      const r = n ? lo(n) : console;
      function o() {
        return (
          (o = Vr(function* () {
            if (u)
              throw new Ku(
                "Cannot iterate over a consumed stream, use `.tee()` to split the stream."
              );
            u = !0;
            let n = !1;
            try {
              var o,
                i = !1,
                l = !1;
              try {
                for (
                  var a,
                    s = jr(
                      (function (e, t) {
                        return ho.apply(this, arguments);
                      })(e, t)
                    );
                  (i = !(a = yield qr(s.next())).done);
                  i = !1
                ) {
                  const t = a.value;
                  if (!n)
                    if (t.data.startsWith("[DONE]")) n = !0;
                    else if (
                      null !== t.event &&
                      t.event.startsWith("thread.")
                    ) {
                      let e;
                      try {
                        e = JSON.parse(t.data);
                      } catch (c) {
                        throw (
                          (console.error(
                            "Could not parse message into JSON:",
                            t.data
                          ),
                          console.error("From chunk:", t.raw),
                          c)
                        );
                      }
                      if ("error" == t.event)
                        throw new Xu(void 0, e.error, e.message, void 0);
                      yield { event: t.event, data: e };
                    } else {
                      let n;
                      try {
                        n = JSON.parse(t.data);
                      } catch (c) {
                        throw (
                          (r.error(
                            "Could not parse message into JSON:",
                            t.data
                          ),
                          r.error("From chunk:", t.raw),
                          c)
                        );
                      }
                      if (n && n.error)
                        throw new Xu(void 0, n.error, void 0, e.headers);
                      yield n;
                    }
                }
              } catch (d) {
                (l = !0), (o = d);
              } finally {
                try {
                  i && null != s.return && (yield qr(s.return()));
                } finally {
                  if (l) throw o;
                }
              }
              n = !0;
            } catch (c) {
              if ($u(c)) return;
              throw c;
            } finally {
              n || t.abort();
            }
          })),
          o.apply(this, arguments)
        );
      }
      return new po(
        function () {
          return o.apply(this, arguments);
        },
        t,
        n
      );
    }
    static fromReadableStream(e, t, n) {
      let u = !1;
      function r() {
        return (r = Vr(function* () {
          const t = new Gr(),
            n = br(e);
          var u,
            r = !1,
            o = !1;
          try {
            for (
              var i, l = jr(n);
              (r = !(i = yield qr(l.next())).done);
              r = !1
            ) {
              const e = i.value;
              for (const n of t.decode(e)) yield n;
            }
          } catch (a) {
            (o = !0), (u = a);
          } finally {
            try {
              r && null != l.return && (yield qr(l.return()));
            } finally {
              if (o) throw u;
            }
          }
          for (const e of t.flush()) yield e;
        })).apply(this, arguments);
      }
      function o() {
        return (
          (o = Vr(function* () {
            if (u)
              throw new Ku(
                "Cannot iterate over a consumed stream, use `.tee()` to split the stream."
              );
            u = !0;
            let e = !1;
            try {
              var n,
                o = !1,
                i = !1;
              try {
                for (
                  var l,
                    a = jr(
                      (function () {
                        return r.apply(this, arguments);
                      })()
                    );
                  (o = !(l = yield qr(a.next())).done);
                  o = !1
                ) {
                  const t = l.value;
                  e || (t && (yield JSON.parse(t)));
                }
              } catch (s) {
                (i = !0), (n = s);
              } finally {
                try {
                  o && null != a.return && (yield qr(a.return()));
                } finally {
                  if (i) throw n;
                }
              }
              e = !0;
            } catch (c) {
              if ($u(c)) return;
              throw c;
            } finally {
              e || t.abort();
            }
          })),
          o.apply(this, arguments)
        );
      }
      return new po(
        function () {
          return o.apply(this, arguments);
        },
        t,
        n
      );
    }
    [((so = new WeakMap()), Symbol.asyncIterator)]() {
      return this.iterator();
    }
    tee() {
      const e = [],
        t = [],
        n = this.iterator(),
        u = (u) => ({
          next: () => {
            if (0 === u.length) {
              const u = n.next();
              e.push(u), t.push(u);
            }
            return u.shift();
          },
        });
      return [
        new po(() => u(e), this.controller, Vu(this, so, "f")),
        new po(() => u(t), this.controller, Vu(this, so, "f")),
      ];
    }
    toReadableStream() {
      const e = this;
      let t;
      return Cr({
        async start() {
          t = e[Symbol.asyncIterator]();
        },
        async pull(e) {
          try {
            const { value: n, done: u } = await t.next();
            if (u) return e.close();
            const r = Kr(JSON.stringify(n) + "\n");
            e.enqueue(r);
          } catch (n) {
            e.error(n);
          }
        },
        async cancel() {
          var e, n;
          await (null === (e = (n = t).return) || void 0 === e
            ? void 0
            : e.call(n));
        },
      });
    }
  }
  function ho() {
    return (
      (ho = Vr(function* (e, t) {
        if (!e.body) {
          if (
            (t.abort(),
            "undefined" !== typeof globalThis.navigator &&
              "ReactNative" === globalThis.navigator.product)
          )
            throw new Ku(
              "The default react-native fetch implementation does not support streaming. Please use expo/fetch: https://docs.expo.dev/versions/latest/sdk/expo/#expofetch-api"
            );
          throw new Ku("Attempted to iterate over a response with no body");
        }
        const n = new mo(),
          u = new Gr(),
          r = br(e.body);
        var o,
          i = !1,
          l = !1;
        try {
          for (
            var a,
              s = jr(
                (function (e) {
                  return Do.apply(this, arguments);
                })(r)
              );
            (i = !(a = yield qr(s.next())).done);
            i = !1
          ) {
            const e = a.value;
            for (const t of u.decode(e)) {
              const e = n.decode(t);
              e && (yield e);
            }
          }
        } catch (c) {
          (l = !0), (o = c);
        } finally {
          try {
            i && null != s.return && (yield qr(s.return()));
          } finally {
            if (l) throw o;
          }
        }
        for (const d of u.flush()) {
          const e = n.decode(d);
          e && (yield e);
        }
      })),
      ho.apply(this, arguments)
    );
  }
  function Do() {
    return (Do = Vr(function* (e) {
      let t = new Uint8Array();
      var n,
        u = !1,
        r = !1;
      try {
        for (var o, i = jr(e); (u = !(o = yield qr(i.next())).done); u = !1) {
          const e = o.value;
          {
            if (null == e) continue;
            const n =
              e instanceof ArrayBuffer
                ? new Uint8Array(e)
                : "string" === typeof e
                ? Kr(e)
                : e;
            let u,
              r = new Uint8Array(t.length + n.length);
            for (r.set(t), r.set(n, t.length), t = r; -1 !== (u = eo(t)); )
              yield t.slice(0, u), (t = t.slice(u));
          }
        }
      } catch (l) {
        (r = !0), (n = l);
      } finally {
        try {
          u && null != i.return && (yield qr(i.return()));
        } finally {
          if (r) throw n;
        }
      }
      t.length > 0 && (yield t);
    })).apply(this, arguments);
  }
  class mo {
    constructor() {
      (this.event = null), (this.data = []), (this.chunks = []);
    }
    decode(e) {
      if ((e.endsWith("\r") && (e = e.substring(0, e.length - 1)), !e)) {
        if (!this.event && !this.data.length) return null;
        const e = {
          event: this.event,
          data: this.data.join("\n"),
          raw: this.chunks,
        };
        return (this.event = null), (this.data = []), (this.chunks = []), e;
      }
      if ((this.chunks.push(e), e.startsWith(":"))) return null;
      let [t, n, u] = (function (e, t) {
        const n = e.indexOf(t);
        if (-1 !== n) return [e.substring(0, n), t, e.substring(n + t.length)];
        return [e, "", ""];
      })(e, ":");
      return (
        u.startsWith(" ") && (u = u.substring(1)),
        "event" === t ? (this.event = u) : "data" === t && this.data.push(u),
        null
      );
    }
  }
  async function go(e, t) {
    const {
        response: n,
        requestLogID: u,
        retryOfRequestLogID: r,
        startTime: o,
      } = t,
      i = await (async (u) => {
        if (t.options.stream)
          return (
            lo(e).debug("response", n.status, n.url, n.headers, n.body),
            t.options.__streamClass
              ? t.options.__streamClass.fromSSEResponse(n, t.controller, e)
              : po.fromSSEResponse(n, t.controller, e)
          );
        if (204 === n.status) return null;
        if (t.options.__binaryResponse) return n;
        const r = n.headers.get("content-type"),
          o =
            null === r ||
            void 0 === r ||
            null === (u = r.split(";")[0]) ||
            void 0 === u
              ? void 0
              : u.trim();
        if (
          (null === o || void 0 === o
            ? void 0
            : o.includes("application/json")) ||
          (null === o || void 0 === o ? void 0 : o.endsWith("+json"))
        ) {
          if ("0" === n.headers.get("content-length")) return;
          return yo(await n.json(), n);
        }
        return await n.text();
      })();
    return (
      lo(e).debug(
        "[".concat(u, "] response parsed"),
        ao({
          retryOfRequestLogID: r,
          url: n.url,
          status: n.status,
          body: i,
          durationMs: Date.now() - o,
        })
      ),
      i
    );
  }
  function yo(e, t) {
    return !e || "object" !== typeof e || Array.isArray(e)
      ? e
      : Object.defineProperty(e, "_request_id", {
          value: t.headers.get("x-request-id"),
          enumerable: !1,
        });
  }
  class vo extends Promise {
    constructor(e, t) {
      let n =
        arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : go;
      super((e) => {
        e(null);
      }),
        (this.responsePromise = t),
        (this.parseResponse = n),
        co.set(this, void 0),
        qu(this, co, e, "f");
    }
    _thenUnwrap(e) {
      return new vo(Vu(this, co, "f"), this.responsePromise, async (t, n) =>
        yo(e(await this.parseResponse(t, n), n), n.response)
      );
    }
    asResponse() {
      return this.responsePromise.then((e) => e.response);
    }
    async withResponse() {
      const [e, t] = await Promise.all([this.parse(), this.asResponse()]);
      return {
        data: e,
        response: t,
        request_id: t.headers.get("x-request-id"),
      };
    }
    parse() {
      return (
        this.parsedPromise ||
          (this.parsedPromise = this.responsePromise.then((e) =>
            this.parseResponse(Vu(this, co, "f"), e)
          )),
        this.parsedPromise
      );
    }
    then(e, t) {
      return this.parse().then(e, t);
    }
    catch(e) {
      return this.parse().catch(e);
    }
    finally(e) {
      return this.parse().finally(e);
    }
  }
  co = new WeakMap();
  class Fo {
    constructor(e, t, n, u) {
      fo.set(this, void 0),
        qu(this, fo, e, "f"),
        (this.options = u),
        (this.response = t),
        (this.body = n);
    }
    hasNextPage() {
      return (
        !!this.getPaginatedItems().length &&
        null != this.nextPageRequestOptions()
      );
    }
    async getNextPage() {
      const e = this.nextPageRequestOptions();
      if (!e)
        throw new Ku(
          "No next page expected; please check `.hasNextPage()` before calling `.getNextPage()`."
        );
      return await Vu(this, fo, "f").requestAPIList(this.constructor, e);
    }
    iterPages() {
      var e = this;
      return Vr(function* () {
        let t = e;
        for (yield t; t.hasNextPage(); )
          (t = yield qr(t.getNextPage())), yield t;
      })();
    }
    [((fo = new WeakMap()), Symbol.asyncIterator)]() {
      var e = this;
      return Vr(function* () {
        var t,
          n = !1,
          u = !1;
        try {
          for (
            var r, o = jr(e.iterPages());
            (n = !(r = yield qr(o.next())).done);
            n = !1
          ) {
            const e = r.value;
            for (const t of e.getPaginatedItems()) yield t;
          }
        } catch (i) {
          (u = !0), (t = i);
        } finally {
          try {
            n && null != o.return && (yield qr(o.return()));
          } finally {
            if (u) throw t;
          }
        }
      })();
    }
  }
  class Co extends vo {
    constructor(e, t, n) {
      super(
        e,
        t,
        async (e, t) => new n(e, t.response, await go(e, t), t.options)
      );
    }
    [Symbol.asyncIterator]() {
      var e = this;
      return Vr(function* () {
        const t = yield qr(e);
        var n,
          u = !1,
          r = !1;
        try {
          for (var o, i = jr(t); (u = !(o = yield qr(i.next())).done); u = !1) {
            const e = o.value;
            yield e;
          }
        } catch (l) {
          (r = !0), (n = l);
        } finally {
          try {
            u && null != i.return && (yield qr(i.return()));
          } finally {
            if (r) throw n;
          }
        }
      })();
    }
  }
  class Eo extends Fo {
    constructor(e, t, n, u) {
      super(e, t, n, u), (this.data = n.data || []), (this.object = n.object);
    }
    getPaginatedItems() {
      var e;
      return null !== (e = this.data) && void 0 !== e ? e : [];
    }
    nextPageRequestOptions() {
      return null;
    }
  }
  class bo extends Fo {
    constructor(e, t, n, u) {
      super(e, t, n, u),
        (this.data = n.data || []),
        (this.has_more = n.has_more || !1);
    }
    getPaginatedItems() {
      var e;
      return null !== (e = this.data) && void 0 !== e ? e : [];
    }
    hasNextPage() {
      return !1 !== this.has_more && super.hasNextPage();
    }
    nextPageRequestOptions() {
      var e;
      const t = this.getPaginatedItems(),
        n = null === (e = t[t.length - 1]) || void 0 === e ? void 0 : e.id;
      return n
        ? h(
            h({}, this.options),
            {},
            { query: h(h({}, pr(this.options.query)), {}, { after: n }) }
          )
        : null;
    }
  }
  class Ao extends Fo {
    constructor(e, t, n, u) {
      super(e, t, n, u),
        (this.data = n.data || []),
        (this.has_more = n.has_more || !1),
        (this.last_id = n.last_id || "");
    }
    getPaginatedItems() {
      var e;
      return null !== (e = this.data) && void 0 !== e ? e : [];
    }
    hasNextPage() {
      return !1 !== this.has_more && super.hasNextPage();
    }
    nextPageRequestOptions() {
      const e = this.last_id;
      return e
        ? h(
            h({}, this.options),
            {},
            { query: h(h({}, pr(this.options.query)), {}, { after: e }) }
          )
        : null;
    }
  }
  const wo = () => {
    if ("undefined" === typeof File) {
      var e;
      const { process: t } = globalThis,
        n =
          "string" ===
            typeof (null === t ||
            void 0 === t ||
            null === (e = t.versions) ||
            void 0 === e
              ? void 0
              : e.node) && parseInt(t.versions.node.split(".")) < 20;
      throw new Error(
        "`File` is not defined as a global, which is required for file uploads." +
          (n
            ? " Update to Node 20 LTS or newer, or set `globalThis.File` to `import('node:buffer').File`."
            : "")
      );
    }
  };
  function ko(e, t, n) {
    return (
      wo(), new File(e, null !== t && void 0 !== t ? t : "unknown_file", n)
    );
  }
  function xo(e) {
    return (
      (
        ("object" === typeof e &&
          null !== e &&
          (("name" in e && e.name && String(e.name)) ||
            ("url" in e && e.url && String(e.url)) ||
            ("filename" in e && e.filename && String(e.filename)) ||
            ("path" in e && e.path && String(e.path)))) ||
        ""
      )
        .split(/[\\/]/)
        .pop() || void 0
    );
  }
  const So = (e) =>
      null != e &&
      "object" === typeof e &&
      "function" === typeof e[Symbol.asyncIterator],
    Bo = async (e, t) =>
      Io(e.body) ? h(h({}, e), {}, { body: await To(e.body, t) }) : e,
    _o = async (e, t) => h(h({}, e), {}, { body: await To(e.body, t) }),
    Po = new WeakMap();
  const To = async (e, t) => {
      if (
        !(await (function (e) {
          const t = "function" === typeof e ? e : e.fetch,
            n = Po.get(t);
          if (n) return n;
          const u = (async () => {
            try {
              const e =
                  "Response" in t
                    ? t.Response
                    : (await t("data:,")).constructor,
                n = new FormData();
              return n.toString() !== (await new e(n).text());
            } catch (e) {
              return !0;
            }
          })();
          return Po.set(t, u), u;
        })(t))
      )
        throw new TypeError(
          "The provided fetch function does not support file uploads with the current global FormData class."
        );
      const n = new FormData();
      return (
        await Promise.all(
          Object.entries(e || {}).map((e) => {
            let [t, u] = e;
            return No(n, t, u);
          })
        ),
        n
      );
    },
    Oo = (e) => e instanceof Blob && "name" in e,
    Io = (e) => {
      if (
        ((e) =>
          "object" === typeof e &&
          null !== e &&
          (e instanceof Response || So(e) || Oo(e)))(e)
      )
        return !0;
      if (Array.isArray(e)) return e.some(Io);
      if (e && "object" === typeof e)
        for (const t in e) if (Io(e[t])) return !0;
      return !1;
    },
    No = async (e, t, n) => {
      if (void 0 !== n) {
        if (null == n)
          throw new TypeError(
            'Received null for "'.concat(
              t,
              "\"; to pass null in FormData, you must use the string 'null'"
            )
          );
        if (
          "string" === typeof n ||
          "number" === typeof n ||
          "boolean" === typeof n
        )
          e.append(t, String(n));
        else if (n instanceof Response)
          e.append(t, ko([await n.blob()], xo(n)));
        else if (So(n))
          e.append(t, ko([await new Response(Er(n)).blob()], xo(n)));
        else if (Oo(n)) e.append(t, n, xo(n));
        else if (Array.isArray(n))
          await Promise.all(n.map((n) => No(e, t + "[]", n)));
        else {
          if ("object" !== typeof n)
            throw new TypeError(
              "Invalid value given to form, expected a string, number, boolean, object, Array, File or Blob but got ".concat(
                n,
                " instead"
              )
            );
          await Promise.all(
            Object.entries(n).map((n) => {
              let [u, r] = n;
              return No(e, "".concat(t, "[").concat(u, "]"), r);
            })
          );
        }
      }
    },
    Lo = (e) =>
      null != e &&
      "object" === typeof e &&
      "number" === typeof e.size &&
      "string" === typeof e.type &&
      "function" === typeof e.text &&
      "function" === typeof e.slice &&
      "function" === typeof e.arrayBuffer;
  async function Ro(e) {
    let t = [];
    if (
      "string" === typeof e ||
      ArrayBuffer.isView(e) ||
      e instanceof ArrayBuffer
    )
      t.push(e);
    else if (Lo(e)) t.push(e instanceof Blob ? e : await e.arrayBuffer());
    else {
      if (!So(e)) {
        var n;
        const t =
          null === e ||
          void 0 === e ||
          null === (n = e.constructor) ||
          void 0 === n
            ? void 0
            : n.name;
        throw new Error(
          "Unexpected data type: "
            .concat(typeof e)
            .concat(t ? "; constructor: ".concat(t) : "")
            .concat(
              (function (e) {
                if ("object" !== typeof e || null === e) return "";
                const t = Object.getOwnPropertyNames(e);
                return "; props: [".concat(
                  t.map((e) => '"'.concat(e, '"')).join(", "),
                  "]"
                );
              })(e)
            )
        );
      }
      var u,
        r = !1,
        o = !1;
      try {
        for (var i, l = jr(e); (r = !(i = await l.next()).done); r = !1) {
          const e = i.value;
          t.push(...(await Ro(e)));
        }
      } catch (a) {
        (o = !0), (u = a);
      } finally {
        try {
          r && null != l.return && (await l.return());
        } finally {
          if (o) throw u;
        }
      }
    }
    return t;
  }
  class zo {
    constructor(e) {
      this._client = e;
    }
  }
  function Mo(e, t) {
    return (
      t || (t = e.slice(0)),
      Object.freeze(
        Object.defineProperties(e, { raw: { value: Object.freeze(t) } })
      )
    );
  }
  function jo(e) {
    return e.replace(/[^A-Za-z0-9\-._~!$&'()*+,;=:@]+/g, encodeURIComponent);
  }
  const Uo = Object.freeze(Object.create(null)),
    Ho = function () {
      let e =
        arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jo;
      return function (t) {
        for (
          var n = arguments.length, u = new Array(n > 1 ? n - 1 : 0), r = 1;
          r < n;
          r++
        )
          u[r - 1] = arguments[r];
        if (1 === t.length) return t[0];
        let o = !1;
        const i = [],
          l = t.reduce((t, n, r) => {
            var l, a, s;
            /[?#]/.test(n) && (o = !0);
            const c = u[r];
            let d = (o ? encodeURIComponent : e)("" + c);
            return (
              r !== u.length &&
                (null == c ||
                  ("object" === typeof c &&
                    c.toString ===
                      (null ===
                        (l = Object.getPrototypeOf(
                          null !==
                            (a = Object.getPrototypeOf(
                              null !== (s = c.hasOwnProperty) && void 0 !== s
                                ? s
                                : Uo
                            )) && void 0 !== a
                            ? a
                            : Uo
                        )) || void 0 === l
                        ? void 0
                        : l.toString))) &&
                ((d = c + ""),
                i.push({
                  start: t.length + n.length,
                  length: d.length,
                  error: "Value of type ".concat(
                    Object.prototype.toString.call(c).slice(8, -1),
                    " is not a valid path parameter"
                  ),
                })),
              t + n + (r === u.length ? "" : d)
            );
          }, ""),
          a = l.split(/[?#]/, 1)[0],
          s = /(?<=^|\/)(?:\.|%2e){1,2}(?=\/|$)/gi;
        let c;
        for (; null !== (c = s.exec(a)); )
          i.push({
            start: c.index,
            length: c[0].length,
            error: 'Value "'.concat(
              c[0],
              "\" can't be safely passed as a path parameter"
            ),
          });
        if ((i.sort((e, t) => e.start - t.start), i.length > 0)) {
          let e = 0;
          const t = i.reduce((t, n) => {
            const u = " ".repeat(n.start - e),
              r = "^".repeat(n.length);
            return (e = n.start + n.length), t + u + r;
          }, "");
          throw new Ku(
            "Path parameters result in path with invalid segments:\n"
              .concat(i.map((e) => e.error).join("\n"), "\n")
              .concat(l, "\n")
              .concat(t)
          );
        }
        return l;
      };
    },
    qo = Ho(jo);
  var Vo;
  class Wo extends zo {
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(Vo || (Vo = Mo(["/chat/completions/", "/messages"])), e),
        bo,
        h({ query: t }, n)
      );
    }
  }
  function $o(e) {
    return void 0 !== e && "function" in e && void 0 !== e.function;
  }
  function Qo(e) {
    return (
      "auto-parseable-response-format" ===
      (null === e || void 0 === e ? void 0 : e.$brand)
    );
  }
  function Ko(e) {
    return (
      "auto-parseable-tool" === (null === e || void 0 === e ? void 0 : e.$brand)
    );
  }
  function Xo(e, t) {
    const n = e.choices.map((e) => {
      var n, u;
      if ("length" === e.finish_reason) throw new lr();
      if ("content_filter" === e.finish_reason) throw new ar();
      return (
        Zo(e.message.tool_calls),
        h(
          h({}, e),
          {},
          {
            message: h(
              h(
                h({}, e.message),
                e.message.tool_calls
                  ? {
                      tool_calls:
                        null !==
                          (n =
                            null === (u = e.message.tool_calls) || void 0 === u
                              ? void 0
                              : u.map((e) =>
                                  (function (e, t) {
                                    var n;
                                    const u =
                                      null === (n = e.tools) || void 0 === n
                                        ? void 0
                                        : n.find((e) => {
                                            var n;
                                            return (
                                              $o(e) &&
                                              (null === (n = e.function) ||
                                              void 0 === n
                                                ? void 0
                                                : n.name) === t.function.name
                                            );
                                          });
                                    return h(
                                      h({}, t),
                                      {},
                                      {
                                        function: h(
                                          h({}, t.function),
                                          {},
                                          {
                                            parsed_arguments: Ko(u)
                                              ? u.$parseRaw(
                                                  t.function.arguments
                                                )
                                              : null !== u &&
                                                void 0 !== u &&
                                                u.function.strict
                                              ? JSON.parse(t.function.arguments)
                                              : null,
                                          }
                                        ),
                                      }
                                    );
                                  })(t, e)
                                )) && void 0 !== n
                          ? n
                          : void 0,
                    }
                  : void 0
              ),
              {},
              {
                parsed:
                  e.message.content && !e.message.refusal
                    ? Yo(t, e.message.content)
                    : null,
              }
            ),
          }
        )
      );
    });
    return h(h({}, e), {}, { choices: n });
  }
  function Yo(e, t) {
    var n, u;
    if (
      "json_schema" !==
      (null === (n = e.response_format) || void 0 === n ? void 0 : n.type)
    )
      return null;
    if (
      "json_schema" ===
      (null === (u = e.response_format) || void 0 === u ? void 0 : u.type)
    ) {
      if ("$parseRaw" in e.response_format) {
        return e.response_format.$parseRaw(t);
      }
      return JSON.parse(t);
    }
    return null;
  }
  function Jo(e, t) {
    var n;
    if (!e || !("tools" in e) || !e.tools) return !1;
    const u =
      null === (n = e.tools) || void 0 === n
        ? void 0
        : n.find((e) => {
            var n;
            return (
              $o(e) &&
              (null === (n = e.function) || void 0 === n ? void 0 : n.name) ===
                t.function.name
            );
          });
    return (
      $o(u) &&
      (Ko(u) || (null === u || void 0 === u ? void 0 : u.function.strict) || !1)
    );
  }
  function Go(e) {
    var t, n;
    return (
      !!Qo(e.response_format) ||
      (null !==
        (t =
          null === (n = e.tools) || void 0 === n
            ? void 0
            : n.some(
                (e) =>
                  Ko(e) || ("function" === e.type && !0 === e.function.strict)
              )) &&
        void 0 !== t &&
        t)
    );
  }
  function Zo(e) {
    for (const t of e || [])
      if ("function" !== t.type)
        throw new Ku(
          "Currently only `function` tool calls are supported; Received `".concat(
            t.type,
            "`"
          )
        );
  }
  const ei = (e) =>
      "assistant" === (null === e || void 0 === e ? void 0 : e.role),
    ti = (e) => "tool" === (null === e || void 0 === e ? void 0 : e.role);
  var ni, ui, ri, oi, ii, li, ai, si, ci, di, fi, pi, hi;
  class Di {
    constructor() {
      ni.add(this),
        (this.controller = new AbortController()),
        ui.set(this, void 0),
        ri.set(this, () => {}),
        oi.set(this, () => {}),
        ii.set(this, void 0),
        li.set(this, () => {}),
        ai.set(this, () => {}),
        si.set(this, {}),
        ci.set(this, !1),
        di.set(this, !1),
        fi.set(this, !1),
        pi.set(this, !1),
        qu(
          this,
          ui,
          new Promise((e, t) => {
            qu(this, ri, e, "f"), qu(this, oi, t, "f");
          }),
          "f"
        ),
        qu(
          this,
          ii,
          new Promise((e, t) => {
            qu(this, li, e, "f"), qu(this, ai, t, "f");
          }),
          "f"
        ),
        Vu(this, ui, "f").catch(() => {}),
        Vu(this, ii, "f").catch(() => {});
    }
    _run(e) {
      setTimeout(() => {
        e().then(() => {
          this._emitFinal(), this._emit("end");
        }, Vu(this, ni, "m", hi).bind(this));
      }, 0);
    }
    _connected() {
      this.ended || (Vu(this, ri, "f").call(this), this._emit("connect"));
    }
    get ended() {
      return Vu(this, ci, "f");
    }
    get errored() {
      return Vu(this, di, "f");
    }
    get aborted() {
      return Vu(this, fi, "f");
    }
    abort() {
      this.controller.abort();
    }
    on(e, t) {
      return (
        (Vu(this, si, "f")[e] || (Vu(this, si, "f")[e] = [])).push({
          listener: t,
        }),
        this
      );
    }
    off(e, t) {
      const n = Vu(this, si, "f")[e];
      if (!n) return this;
      const u = n.findIndex((e) => e.listener === t);
      return u >= 0 && n.splice(u, 1), this;
    }
    once(e, t) {
      return (
        (Vu(this, si, "f")[e] || (Vu(this, si, "f")[e] = [])).push({
          listener: t,
          once: !0,
        }),
        this
      );
    }
    emitted(e) {
      return new Promise((t, n) => {
        qu(this, pi, !0, "f"),
          "error" !== e && this.once("error", n),
          this.once(e, t);
      });
    }
    async done() {
      qu(this, pi, !0, "f"), await Vu(this, ii, "f");
    }
    _emit(e) {
      for (
        var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), u = 1;
        u < t;
        u++
      )
        n[u - 1] = arguments[u];
      if (Vu(this, ci, "f")) return;
      "end" === e && (qu(this, ci, !0, "f"), Vu(this, li, "f").call(this));
      const r = Vu(this, si, "f")[e];
      if (
        (r &&
          ((Vu(this, si, "f")[e] = r.filter((e) => !e.once)),
          r.forEach((e) => {
            let { listener: t } = e;
            return t(...n);
          })),
        "abort" === e)
      ) {
        const e = n[0];
        return (
          Vu(this, pi, "f") ||
            (null !== r && void 0 !== r && r.length) ||
            Promise.reject(e),
          Vu(this, oi, "f").call(this, e),
          Vu(this, ai, "f").call(this, e),
          void this._emit("end")
        );
      }
      if ("error" === e) {
        const e = n[0];
        Vu(this, pi, "f") ||
          (null !== r && void 0 !== r && r.length) ||
          Promise.reject(e),
          Vu(this, oi, "f").call(this, e),
          Vu(this, ai, "f").call(this, e),
          this._emit("end");
      }
    }
    _emitFinal() {}
  }
  function mi(e) {
    return "function" === typeof e.parse;
  }
  (ui = new WeakMap()),
    (ri = new WeakMap()),
    (oi = new WeakMap()),
    (ii = new WeakMap()),
    (li = new WeakMap()),
    (ai = new WeakMap()),
    (si = new WeakMap()),
    (ci = new WeakMap()),
    (di = new WeakMap()),
    (fi = new WeakMap()),
    (pi = new WeakMap()),
    (ni = new WeakSet()),
    (hi = function (e) {
      if (
        (qu(this, di, !0, "f"),
        e instanceof Error && "AbortError" === e.name && (e = new Yu()),
        e instanceof Yu)
      )
        return qu(this, fi, !0, "f"), this._emit("abort", e);
      if (e instanceof Ku) return this._emit("error", e);
      if (e instanceof Error) {
        const t = new Ku(e.message);
        return (t.cause = e), this._emit("error", t);
      }
      return this._emit("error", new Ku(String(e)));
    });
  const gi = ["tool_choice", "stream"];
  var yi, vi, Fi, Ci, Ei, bi, Ai, wi;
  const ki = 10;
  class xi extends Di {
    constructor() {
      super(...arguments),
        yi.add(this),
        (this._chatCompletions = []),
        (this.messages = []);
    }
    _addChatCompletion(e) {
      var t;
      this._chatCompletions.push(e), this._emit("chatCompletion", e);
      const n =
        null === (t = e.choices[0]) || void 0 === t ? void 0 : t.message;
      return n && this._addMessage(n), e;
    }
    _addMessage(e) {
      let t =
        !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (("content" in e || (e.content = null), this.messages.push(e), t))
        if ((this._emit("message", e), ti(e) && e.content))
          this._emit("functionToolCallResult", e.content);
        else if (ei(e) && e.tool_calls)
          for (const n of e.tool_calls)
            "function" === n.type && this._emit("functionToolCall", n.function);
    }
    async finalChatCompletion() {
      await this.done();
      const e = this._chatCompletions[this._chatCompletions.length - 1];
      if (!e) throw new Ku("stream ended without producing a ChatCompletion");
      return e;
    }
    async finalContent() {
      return await this.done(), Vu(this, yi, "m", vi).call(this);
    }
    async finalMessage() {
      return await this.done(), Vu(this, yi, "m", Fi).call(this);
    }
    async finalFunctionToolCall() {
      return await this.done(), Vu(this, yi, "m", Ci).call(this);
    }
    async finalFunctionToolCallResult() {
      return await this.done(), Vu(this, yi, "m", Ei).call(this);
    }
    async totalUsage() {
      return await this.done(), Vu(this, yi, "m", bi).call(this);
    }
    allChatCompletions() {
      return [...this._chatCompletions];
    }
    _emitFinal() {
      const e = this._chatCompletions[this._chatCompletions.length - 1];
      e && this._emit("finalChatCompletion", e);
      const t = Vu(this, yi, "m", Fi).call(this);
      t && this._emit("finalMessage", t);
      const n = Vu(this, yi, "m", vi).call(this);
      n && this._emit("finalContent", n);
      const u = Vu(this, yi, "m", Ci).call(this);
      u && this._emit("finalFunctionToolCall", u);
      const r = Vu(this, yi, "m", Ei).call(this);
      null != r && this._emit("finalFunctionToolCallResult", r),
        this._chatCompletions.some((e) => e.usage) &&
          this._emit("totalUsage", Vu(this, yi, "m", bi).call(this));
    }
    async _createChatCompletion(e, t, n) {
      const u = null === n || void 0 === n ? void 0 : n.signal;
      u &&
        (u.aborted && this.controller.abort(),
        u.addEventListener("abort", () => this.controller.abort())),
        Vu(this, yi, "m", Ai).call(this, t);
      const r = await e.chat.completions.create(
        h(h({}, t), {}, { stream: !1 }),
        h(h({}, n), {}, { signal: this.controller.signal })
      );
      return this._connected(), this._addChatCompletion(Xo(r, t));
    }
    async _runChatCompletion(e, t, n) {
      for (const u of t.messages) this._addMessage(u, !1);
      return await this._createChatCompletion(e, t, n);
    }
    async _runTools(e, t, n) {
      var u;
      const r = "tool",
        { tool_choice: o = "auto", stream: i } = t,
        l = Ln(t, gi),
        a =
          "string" !== typeof o &&
          "function" === o.type &&
          (null === o ||
          void 0 === o ||
          null === (u = o.function) ||
          void 0 === u
            ? void 0
            : u.name),
        { maxChatCompletions: s = ki } = n || {},
        c = t.tools.map((e) => {
          if (Ko(e)) {
            if (!e.$callback)
              throw new Ku(
                "Tool given to `.runTools()` that does not have an associated function"
              );
            return {
              type: "function",
              function: {
                function: e.$callback,
                name: e.function.name,
                description: e.function.description || "",
                parameters: e.function.parameters,
                parse: e.$parseRaw,
                strict: !0,
              },
            };
          }
          return e;
        }),
        d = {};
      for (const h of c)
        "function" === h.type &&
          (d[h.function.name || h.function.function.name] = h.function);
      const f =
        "tools" in t
          ? c.map((e) =>
              "function" === e.type
                ? {
                    type: "function",
                    function: {
                      name: e.function.name || e.function.function.name,
                      parameters: e.function.parameters,
                      description: e.function.description,
                      strict: e.function.strict,
                    },
                  }
                : e
            )
          : void 0;
      for (const h of t.messages) this._addMessage(h, !1);
      for (let g = 0; g < s; ++g) {
        var p, D;
        const t =
          null ===
            (p = (
              await this._createChatCompletion(
                e,
                h(
                  h({}, l),
                  {},
                  { tool_choice: o, tools: f, messages: [...this.messages] }
                ),
                n
              )
            ).choices[0]) || void 0 === p
            ? void 0
            : p.message;
        if (!t) throw new Ku("missing message in ChatCompletion response");
        if (null === (D = t.tool_calls) || void 0 === D || !D.length) return;
        for (const e of t.tool_calls) {
          if ("function" !== e.type) continue;
          const t = e.id,
            { name: n, arguments: u } = e.function,
            o = d[n];
          if (!o) {
            const e = "Invalid tool_call: "
              .concat(JSON.stringify(n), ". Available options are: ")
              .concat(
                Object.keys(d)
                  .map((e) => JSON.stringify(e))
                  .join(", "),
                ". Please try again"
              );
            this._addMessage({ role: r, tool_call_id: t, content: e });
            continue;
          }
          if (a && a !== n) {
            const e = "Invalid tool_call: "
              .concat(JSON.stringify(n), ". ")
              .concat(JSON.stringify(a), " requested. Please try again");
            this._addMessage({ role: r, tool_call_id: t, content: e });
            continue;
          }
          let i;
          try {
            i = mi(o) ? await o.parse(u) : u;
          } catch (m) {
            const e = m instanceof Error ? m.message : String(m);
            this._addMessage({ role: r, tool_call_id: t, content: e });
            continue;
          }
          const l = await o.function(i, this),
            s = Vu(this, yi, "m", wi).call(this, l);
          if ((this._addMessage({ role: r, tool_call_id: t, content: s }), a))
            return;
        }
      }
    }
  }
  (yi = new WeakSet()),
    (vi = function () {
      var e;
      return null !== (e = Vu(this, yi, "m", Fi).call(this).content) &&
        void 0 !== e
        ? e
        : null;
    }),
    (Fi = function () {
      let e = this.messages.length;
      for (; e-- > 0; ) {
        const u = this.messages[e];
        if (ei(u)) {
          var t, n;
          return h(
            h({}, u),
            {},
            {
              content: null !== (t = u.content) && void 0 !== t ? t : null,
              refusal: null !== (n = u.refusal) && void 0 !== n ? n : null,
            }
          );
        }
      }
      throw new Ku(
        "stream ended without producing a ChatCompletionMessage with role=assistant"
      );
    }),
    (Ci = function () {
      for (let n = this.messages.length - 1; n >= 0; n--) {
        var e;
        const u = this.messages[n];
        var t;
        if (
          ei(u) &&
          null !== u &&
          void 0 !== u &&
          null !== (e = u.tool_calls) &&
          void 0 !== e &&
          e.length
        )
          return null ===
            (t = u.tool_calls.filter((e) => "function" === e.type).at(-1)) ||
            void 0 === t
            ? void 0
            : t.function;
      }
    }),
    (Ei = function () {
      for (let e = this.messages.length - 1; e >= 0; e--) {
        const t = this.messages[e];
        if (
          ti(t) &&
          null != t.content &&
          "string" === typeof t.content &&
          this.messages.some((e) => {
            var n;
            return (
              "assistant" === e.role &&
              (null === (n = e.tool_calls) || void 0 === n
                ? void 0
                : n.some(
                    (e) => "function" === e.type && e.id === t.tool_call_id
                  ))
            );
          })
        )
          return t.content;
      }
    }),
    (bi = function () {
      const e = { completion_tokens: 0, prompt_tokens: 0, total_tokens: 0 };
      for (const { usage: t } of this._chatCompletions)
        t &&
          ((e.completion_tokens += t.completion_tokens),
          (e.prompt_tokens += t.prompt_tokens),
          (e.total_tokens += t.total_tokens));
      return e;
    }),
    (Ai = function (e) {
      if (null != e.n && e.n > 1)
        throw new Ku(
          "ChatCompletion convenience helpers only support n=1 at this time. To use n>1, please use chat.completions.create() directly."
        );
    }),
    (wi = function (e) {
      return "string" === typeof e
        ? e
        : void 0 === e
        ? "undefined"
        : JSON.stringify(e);
    });
  class Si extends xi {
    static runTools(e, t, n) {
      const u = new Si(),
        r = h(
          h({}, n),
          {},
          {
            headers: h(
              h({}, null === n || void 0 === n ? void 0 : n.headers),
              {},
              { "X-Stainless-Helper-Method": "runTools" }
            ),
          }
        );
      return u._run(() => u._runTools(e, t, r)), u;
    }
    _addMessage(e) {
      let t =
        !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      super._addMessage(e, t),
        ei(e) && e.content && this._emit("content", e.content);
    }
  }
  const Bi = {
    STR: 1,
    NUM: 2,
    ARR: 4,
    OBJ: 8,
    NULL: 16,
    BOOL: 32,
    NAN: 64,
    INFINITY: 128,
    MINUS_INFINITY: 256,
    INF: 384,
    SPECIAL: 496,
    ATOM: 499,
    COLLECTION: 12,
    ALL: 511,
  };
  class _i extends Error {}
  class Pi extends Error {}
  const Ti = (e, t) => {
      const n = e.length;
      let u = 0;
      const r = (e) => {
          throw new _i("".concat(e, " at position ").concat(u));
        },
        o = (e) => {
          throw new Pi("".concat(e, " at position ").concat(u));
        },
        i = () => (
          d(),
          u >= n && r("Unexpected end of input"),
          '"' === e[u]
            ? l()
            : "{" === e[u]
            ? a()
            : "[" === e[u]
            ? s()
            : "null" === e.substring(u, u + 4) ||
              (Bi.NULL & t && n - u < 4 && "null".startsWith(e.substring(u)))
            ? ((u += 4), null)
            : "true" === e.substring(u, u + 4) ||
              (Bi.BOOL & t && n - u < 4 && "true".startsWith(e.substring(u)))
            ? ((u += 4), !0)
            : "false" === e.substring(u, u + 5) ||
              (Bi.BOOL & t && n - u < 5 && "false".startsWith(e.substring(u)))
            ? ((u += 5), !1)
            : "Infinity" === e.substring(u, u + 8) ||
              (Bi.INFINITY & t &&
                n - u < 8 &&
                "Infinity".startsWith(e.substring(u)))
            ? ((u += 8), 1 / 0)
            : "-Infinity" === e.substring(u, u + 9) ||
              (Bi.MINUS_INFINITY & t &&
                1 < n - u &&
                n - u < 9 &&
                "-Infinity".startsWith(e.substring(u)))
            ? ((u += 9), -1 / 0)
            : "NaN" === e.substring(u, u + 3) ||
              (Bi.NAN & t && n - u < 3 && "NaN".startsWith(e.substring(u)))
            ? ((u += 3), NaN)
            : c()
        ),
        l = () => {
          const i = u;
          let l = !1;
          for (u++; u < n && ('"' !== e[u] || (l && "\\" === e[u - 1])); )
            (l = "\\" === e[u] && !l), u++;
          if ('"' == e.charAt(u))
            try {
              return JSON.parse(e.substring(i, ++u - Number(l)));
            } catch (a) {
              o(String(a));
            }
          else if (Bi.STR & t)
            try {
              return JSON.parse(e.substring(i, u - Number(l)) + '"');
            } catch (a) {
              return JSON.parse(e.substring(i, e.lastIndexOf("\\")) + '"');
            }
          r("Unterminated string literal");
        },
        a = () => {
          u++, d();
          const o = {};
          try {
            for (; "}" !== e[u]; ) {
              if ((d(), u >= n && Bi.OBJ & t)) return o;
              const r = l();
              d(), u++;
              try {
                const e = i();
                Object.defineProperty(o, r, {
                  value: e,
                  writable: !0,
                  enumerable: !0,
                  configurable: !0,
                });
              } catch (a) {
                if (Bi.OBJ & t) return o;
                throw a;
              }
              d(), "," === e[u] && u++;
            }
          } catch (a) {
            if (Bi.OBJ & t) return o;
            r("Expected '}' at end of object");
          }
          return u++, o;
        },
        s = () => {
          u++;
          const n = [];
          try {
            for (; "]" !== e[u]; ) n.push(i()), d(), "," === e[u] && u++;
          } catch (o) {
            if (Bi.ARR & t) return n;
            r("Expected ']' at end of array");
          }
          return u++, n;
        },
        c = () => {
          if (0 === u) {
            "-" === e && Bi.NUM & t && r("Not sure what '-' is");
            try {
              return JSON.parse(e);
            } catch (l) {
              if (Bi.NUM & t)
                try {
                  return "." === e[e.length - 1]
                    ? JSON.parse(e.substring(0, e.lastIndexOf(".")))
                    : JSON.parse(e.substring(0, e.lastIndexOf("e")));
                } catch (l) {}
              o(String(l));
            }
          }
          const i = u;
          for ("-" === e[u] && u++; e[u] && !",]}".includes(e[u]); ) u++;
          u != n || Bi.NUM & t || r("Unterminated number literal");
          try {
            return JSON.parse(e.substring(i, u));
          } catch (l) {
            "-" === e.substring(i, u) &&
              Bi.NUM & t &&
              r("Not sure what '-' is");
            try {
              return JSON.parse(e.substring(i, e.lastIndexOf("e")));
            } catch (l) {
              o(String(l));
            }
          }
        },
        d = () => {
          for (; u < n && " \n\r\t".includes(e[u]); ) u++;
        };
      return i();
    },
    Oi = (e) =>
      (function (e) {
        let t =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : Bi.ALL;
        if ("string" !== typeof e)
          throw new TypeError("expecting str, got ".concat(typeof e));
        if (!e.trim()) throw new Error("".concat(e, " is empty"));
        return Ti(e.trim(), t);
      })(e, Bi.ALL ^ Bi.NUM),
    Ii = ["choices"],
    Ni = ["delta", "finish_reason", "index", "logprobs"],
    Li = ["content", "refusal"],
    Ri = ["content", "refusal", "function_call", "role", "tool_calls"],
    zi = ["index", "id", "type", "function"],
    Mi = ["id", "choices", "created", "model", "system_fingerprint"],
    ji = ["message", "finish_reason", "index", "logprobs"],
    Ui = ["content", "function_call", "tool_calls"],
    Hi = ["function", "type", "id"],
    qi = ["arguments", "name"];
  var Vi, Wi, $i, Qi, Ki, Xi, Yi, Ji, Gi, Zi, el, tl, nl, ul, rl;
  class ol extends xi {
    constructor(e) {
      super(),
        Vi.add(this),
        Wi.set(this, void 0),
        $i.set(this, void 0),
        Qi.set(this, void 0),
        qu(this, Wi, e, "f"),
        qu(this, $i, [], "f");
    }
    get currentChatCompletionSnapshot() {
      return Vu(this, Qi, "f");
    }
    static fromReadableStream(e) {
      const t = new ol(null);
      return t._run(() => t._fromReadableStream(e)), t;
    }
    static createChatCompletion(e, t, n) {
      const u = new ol(t);
      return (
        u._run(() =>
          u._runChatCompletion(
            e,
            h(h({}, t), {}, { stream: !0 }),
            h(
              h({}, n),
              {},
              {
                headers: h(
                  h({}, null === n || void 0 === n ? void 0 : n.headers),
                  {},
                  { "X-Stainless-Helper-Method": "stream" }
                ),
              }
            )
          )
        ),
        u
      );
    }
    async _createChatCompletion(e, t, n) {
      var u;
      super._createChatCompletion;
      const r = null === n || void 0 === n ? void 0 : n.signal;
      r &&
        (r.aborted && this.controller.abort(),
        r.addEventListener("abort", () => this.controller.abort())),
        Vu(this, Vi, "m", Ki).call(this);
      const o = await e.chat.completions.create(
        h(h({}, t), {}, { stream: !0 }),
        h(h({}, n), {}, { signal: this.controller.signal })
      );
      this._connected();
      var i,
        l = !1,
        a = !1;
      try {
        for (var s, c = jr(o); (l = !(s = await c.next()).done); l = !1) {
          const e = s.value;
          Vu(this, Vi, "m", Yi).call(this, e);
        }
      } catch (d) {
        (a = !0), (i = d);
      } finally {
        try {
          l && null != c.return && (await c.return());
        } finally {
          if (a) throw i;
        }
      }
      if (null !== (u = o.controller.signal) && void 0 !== u && u.aborted)
        throw new Yu();
      return this._addChatCompletion(Vu(this, Vi, "m", Zi).call(this));
    }
    async _fromReadableStream(e, t) {
      var n;
      const u = null === t || void 0 === t ? void 0 : t.signal;
      u &&
        (u.aborted && this.controller.abort(),
        u.addEventListener("abort", () => this.controller.abort())),
        Vu(this, Vi, "m", Ki).call(this),
        this._connected();
      const r = po.fromReadableStream(e, this.controller);
      let o;
      var i,
        l = !1,
        a = !1;
      try {
        for (var s, c = jr(r); (l = !(s = await c.next()).done); l = !1) {
          const e = s.value;
          o &&
            o !== e.id &&
            this._addChatCompletion(Vu(this, Vi, "m", Zi).call(this)),
            Vu(this, Vi, "m", Yi).call(this, e),
            (o = e.id);
        }
      } catch (d) {
        (a = !0), (i = d);
      } finally {
        try {
          l && null != c.return && (await c.return());
        } finally {
          if (a) throw i;
        }
      }
      if (null !== (n = r.controller.signal) && void 0 !== n && n.aborted)
        throw new Yu();
      return this._addChatCompletion(Vu(this, Vi, "m", Zi).call(this));
    }
    [((Wi = new WeakMap()),
    ($i = new WeakMap()),
    (Qi = new WeakMap()),
    (Vi = new WeakSet()),
    (Ki = function () {
      this.ended || qu(this, Qi, void 0, "f");
    }),
    (Xi = function (e) {
      let t = Vu(this, $i, "f")[e.index];
      return (
        t ||
        ((t = {
          content_done: !1,
          refusal_done: !1,
          logprobs_content_done: !1,
          logprobs_refusal_done: !1,
          done_tool_calls: new Set(),
          current_tool_call_index: null,
        }),
        (Vu(this, $i, "f")[e.index] = t),
        t)
      );
    }),
    (Yi = function (e) {
      if (this.ended) return;
      const t = Vu(this, Vi, "m", tl).call(this, e);
      this._emit("chunk", e, t);
      for (const E of e.choices) {
        var n, u, r, o, i, l, a, s;
        const e = t.choices[E.index];
        var c, d, f, p, h, D;
        if (
          (null != E.delta.content &&
            "assistant" ===
              (null === (n = e.message) || void 0 === n ? void 0 : n.role) &&
            null !== (u = e.message) &&
            void 0 !== u &&
            u.content &&
            (this._emit("content", E.delta.content, e.message.content),
            this._emit("content.delta", {
              delta: E.delta.content,
              snapshot: e.message.content,
              parsed: e.message.parsed,
            })),
          null != E.delta.refusal &&
            "assistant" ===
              (null === (r = e.message) || void 0 === r ? void 0 : r.role) &&
            null !== (o = e.message) &&
            void 0 !== o &&
            o.refusal &&
            this._emit("refusal.delta", {
              delta: E.delta.refusal,
              snapshot: e.message.refusal,
            }),
          null !=
            (null === (i = E.logprobs) || void 0 === i ? void 0 : i.content) &&
            "assistant" ===
              (null === (l = e.message) || void 0 === l ? void 0 : l.role))
        )
          this._emit("logprobs.content.delta", {
            content:
              null === (c = E.logprobs) || void 0 === c ? void 0 : c.content,
            snapshot:
              null !==
                (d =
                  null === (f = e.logprobs) || void 0 === f
                    ? void 0
                    : f.content) && void 0 !== d
                ? d
                : [],
          });
        if (
          null !=
            (null === (a = E.logprobs) || void 0 === a ? void 0 : a.refusal) &&
          "assistant" ===
            (null === (s = e.message) || void 0 === s ? void 0 : s.role)
        )
          this._emit("logprobs.refusal.delta", {
            refusal:
              null === (p = E.logprobs) || void 0 === p ? void 0 : p.refusal,
            snapshot:
              null !==
                (h =
                  null === (D = e.logprobs) || void 0 === D
                    ? void 0
                    : D.refusal) && void 0 !== h
                ? h
                : [],
          });
        const b = Vu(this, Vi, "m", Xi).call(this, e);
        e.finish_reason &&
          (Vu(this, Vi, "m", Gi).call(this, e),
          null != b.current_tool_call_index &&
            Vu(this, Vi, "m", Ji).call(this, e, b.current_tool_call_index));
        for (const t of null !== (m = E.delta.tool_calls) && void 0 !== m
          ? m
          : []) {
          var m;
          b.current_tool_call_index !== t.index &&
            (Vu(this, Vi, "m", Gi).call(this, e),
            null != b.current_tool_call_index &&
              Vu(this, Vi, "m", Ji).call(this, e, b.current_tool_call_index)),
            (b.current_tool_call_index = t.index);
        }
        for (const t of null !== (g = E.delta.tool_calls) && void 0 !== g
          ? g
          : []) {
          var g, y;
          const n =
            null === (y = e.message.tool_calls) || void 0 === y
              ? void 0
              : y[t.index];
          var v, F, C;
          if (null !== n && void 0 !== n && n.type)
            if ("function" === (null === n || void 0 === n ? void 0 : n.type))
              this._emit("tool_calls.function.arguments.delta", {
                name:
                  null === (v = n.function) || void 0 === v ? void 0 : v.name,
                index: t.index,
                arguments: n.function.arguments,
                parsed_arguments: n.function.parsed_arguments,
                arguments_delta:
                  null !==
                    (F =
                      null === (C = t.function) || void 0 === C
                        ? void 0
                        : C.arguments) && void 0 !== F
                    ? F
                    : "",
              });
            else al(null === n || void 0 === n ? void 0 : n.type);
        }
      }
    }),
    (Ji = function (e, t) {
      var n;
      if (Vu(this, Vi, "m", Xi).call(this, e).done_tool_calls.has(t)) return;
      const u =
        null === (n = e.message.tool_calls) || void 0 === n ? void 0 : n[t];
      if (!u) throw new Error("no tool call snapshot");
      if (!u.type) throw new Error("tool call snapshot missing `type`");
      if ("function" === u.type) {
        var r;
        const e =
          null === (r = Vu(this, Wi, "f")) ||
          void 0 === r ||
          null === (r = r.tools) ||
          void 0 === r
            ? void 0
            : r.find((e) => $o(e) && e.function.name === u.function.name);
        this._emit("tool_calls.function.arguments.done", {
          name: u.function.name,
          index: t,
          arguments: u.function.arguments,
          parsed_arguments: Ko(e)
            ? e.$parseRaw(u.function.arguments)
            : null !== e && void 0 !== e && e.function.strict
            ? JSON.parse(u.function.arguments)
            : null,
        });
      } else u.type;
    }),
    (Gi = function (e) {
      var t, n;
      const u = Vu(this, Vi, "m", Xi).call(this, e);
      if (e.message.content && !u.content_done) {
        u.content_done = !0;
        const t = Vu(this, Vi, "m", el).call(this);
        this._emit("content.done", {
          content: e.message.content,
          parsed: t ? t.$parseRaw(e.message.content) : null,
        });
      }
      e.message.refusal &&
        !u.refusal_done &&
        ((u.refusal_done = !0),
        this._emit("refusal.done", { refusal: e.message.refusal })),
        null !== (t = e.logprobs) &&
          void 0 !== t &&
          t.content &&
          !u.logprobs_content_done &&
          ((u.logprobs_content_done = !0),
          this._emit("logprobs.content.done", { content: e.logprobs.content })),
        null !== (n = e.logprobs) &&
          void 0 !== n &&
          n.refusal &&
          !u.logprobs_refusal_done &&
          ((u.logprobs_refusal_done = !0),
          this._emit("logprobs.refusal.done", { refusal: e.logprobs.refusal }));
    }),
    (Zi = function () {
      if (this.ended) throw new Ku("stream has ended, this shouldn't happen");
      const e = Vu(this, Qi, "f");
      if (!e) throw new Ku("request ended without sending any chunks");
      return (
        qu(this, Qi, void 0, "f"),
        qu(this, $i, [], "f"),
        (function (e, t) {
          const {
              id: n,
              choices: u,
              created: r,
              model: o,
              system_fingerprint: i,
            } = e,
            l = Ln(e, Mi),
            a = h(
              h({}, l),
              {},
              {
                id: n,
                choices: u.map((t) => {
                  var n;
                  let {
                      message: u,
                      finish_reason: r,
                      index: o,
                      logprobs: i,
                    } = t,
                    l = Ln(t, ji);
                  if (!r)
                    throw new Ku("missing finish_reason for choice ".concat(o));
                  const {
                      content: a = null,
                      function_call: s,
                      tool_calls: c,
                    } = u,
                    d = Ln(u, Ui),
                    f = u.role;
                  if (!f) throw new Ku("missing role for choice ".concat(o));
                  if (s) {
                    var p;
                    const { arguments: e, name: t } = s;
                    if (null == e)
                      throw new Ku(
                        "missing function_call.arguments for choice ".concat(o)
                      );
                    if (!t)
                      throw new Ku(
                        "missing function_call.name for choice ".concat(o)
                      );
                    return h(
                      h({}, l),
                      {},
                      {
                        message: {
                          content: a,
                          function_call: { arguments: e, name: t },
                          role: f,
                          refusal:
                            null !== (p = u.refusal) && void 0 !== p ? p : null,
                        },
                        finish_reason: r,
                        index: o,
                        logprobs: i,
                      }
                    );
                  }
                  var D;
                  return h(
                    h({}, l),
                    {},
                    c
                      ? {
                          index: o,
                          finish_reason: r,
                          logprobs: i,
                          message: h(
                            h({}, d),
                            {},
                            {
                              role: f,
                              content: a,
                              refusal:
                                null !== (D = u.refusal) && void 0 !== D
                                  ? D
                                  : null,
                              tool_calls: c.map((t, n) => {
                                const { function: u, type: r, id: i } = t,
                                  l = Ln(t, Hi),
                                  a = u || {},
                                  { arguments: s, name: c } = a,
                                  d = Ln(a, qi);
                                if (null == i)
                                  throw new Ku(
                                    "missing choices["
                                      .concat(o, "].tool_calls[")
                                      .concat(n, "].id\n")
                                      .concat(il(e))
                                  );
                                if (null == r)
                                  throw new Ku(
                                    "missing choices["
                                      .concat(o, "].tool_calls[")
                                      .concat(n, "].type\n")
                                      .concat(il(e))
                                  );
                                if (null == c)
                                  throw new Ku(
                                    "missing choices["
                                      .concat(o, "].tool_calls[")
                                      .concat(n, "].function.name\n")
                                      .concat(il(e))
                                  );
                                if (null == s)
                                  throw new Ku(
                                    "missing choices["
                                      .concat(o, "].tool_calls[")
                                      .concat(n, "].function.arguments\n")
                                      .concat(il(e))
                                  );
                                return h(
                                  h({}, l),
                                  {},
                                  {
                                    id: i,
                                    type: r,
                                    function: h(
                                      h({}, d),
                                      {},
                                      { name: c, arguments: s }
                                    ),
                                  }
                                );
                              }),
                            }
                          ),
                        }
                      : {
                          message: h(
                            h({}, d),
                            {},
                            {
                              content: a,
                              role: f,
                              refusal:
                                null !== (n = u.refusal) && void 0 !== n
                                  ? n
                                  : null,
                            }
                          ),
                          finish_reason: r,
                          index: o,
                          logprobs: i,
                        }
                  );
                }),
                created: r,
                model: o,
                object: "chat.completion",
              },
              i ? { system_fingerprint: i } : {}
            );
          return (function (e, t) {
            return t && Go(t)
              ? Xo(e, t)
              : h(
                  h({}, e),
                  {},
                  {
                    choices: e.choices.map(
                      (e) => (
                        Zo(e.message.tool_calls),
                        h(
                          h({}, e),
                          {},
                          {
                            message: h(
                              h({}, e.message),
                              {},
                              { parsed: null },
                              e.message.tool_calls
                                ? { tool_calls: e.message.tool_calls }
                                : void 0
                            ),
                          }
                        )
                      )
                    ),
                  }
                );
          })(a, t);
        })(e, Vu(this, Wi, "f"))
      );
    }),
    (el = function () {
      var e;
      const t =
        null === (e = Vu(this, Wi, "f")) || void 0 === e
          ? void 0
          : e.response_format;
      return Qo(t) ? t : null;
    }),
    (tl = function (e) {
      var t, n, u, r;
      let o = Vu(this, Qi, "f");
      const { choices: i } = e,
        l = Ln(e, Ii);
      o
        ? Object.assign(o, l)
        : (o = qu(this, Qi, h(h({}, l), {}, { choices: [] }), "f"));
      for (const D of e.choices) {
        const { delta: e, finish_reason: i, index: l, logprobs: m = null } = D,
          g = Ln(D, Ni);
        {
          let D = o.choices[l];
          if (
            (D ||
              (D = o.choices[l] =
                h({ finish_reason: i, index: l, message: {}, logprobs: m }, g)),
            m)
          )
            if (D.logprobs) {
              const { content: e, refusal: u } = m,
                r = Ln(m, Li);
              var a, s;
              if ((ll(r), Object.assign(D.logprobs, r), e))
                (null !== (a = (t = D.logprobs).content) && void 0 !== a) ||
                  (t.content = []),
                  D.logprobs.content.push(...e);
              if (u)
                (null !== (s = (n = D.logprobs).refusal) && void 0 !== s) ||
                  (n.refusal = []),
                  D.logprobs.refusal.push(...u);
            } else D.logprobs = Object.assign({}, m);
          if (
            i &&
            ((D.finish_reason = i), Vu(this, Wi, "f") && Go(Vu(this, Wi, "f")))
          ) {
            if ("length" === i) throw new lr();
            if ("content_filter" === i) throw new ar();
          }
          if ((Object.assign(D, g), !e)) continue;
          const {
              content: y,
              refusal: v,
              function_call: F,
              role: C,
              tool_calls: E,
            } = e,
            b = Ln(e, Ri);
          var c;
          if (
            (ll(b),
            Object.assign(D.message, b),
            v && (D.message.refusal = (D.message.refusal || "") + v),
            C && (D.message.role = C),
            F)
          )
            if (D.message.function_call) {
              if (
                (F.name && (D.message.function_call.name = F.name), F.arguments)
              )
                (null !== (c = (u = D.message.function_call).arguments) &&
                  void 0 !== c) ||
                  (u.arguments = ""),
                  (D.message.function_call.arguments += F.arguments);
            } else D.message.function_call = F;
          if (
            (y &&
              ((D.message.content = (D.message.content || "") + y),
              !D.message.refusal &&
                Vu(this, Vi, "m", el).call(this) &&
                (D.message.parsed = Oi(D.message.content))),
            E)
          ) {
            D.message.tool_calls || (D.message.tool_calls = []);
            for (const e of E) {
              var d, f, p;
              const { index: t, id: n, type: u, function: o } = e,
                i = Ln(e, zi),
                l =
                  null !== (d = (r = D.message.tool_calls)[t]) && void 0 !== d
                    ? d
                    : (r[t] = {});
              Object.assign(l, i),
                n && (l.id = n),
                u && (l.type = u),
                o &&
                  ((null !== (f = l.function) && void 0 !== f) ||
                    (l.function = {
                      name: null !== (p = o.name) && void 0 !== p ? p : "",
                      arguments: "",
                    })),
                null !== o &&
                  void 0 !== o &&
                  o.name &&
                  (l.function.name = o.name),
                null !== o &&
                  void 0 !== o &&
                  o.arguments &&
                  ((l.function.arguments += o.arguments),
                  Jo(Vu(this, Wi, "f"), l) &&
                    (l.function.parsed_arguments = Oi(l.function.arguments)));
            }
          }
        }
      }
      return o;
    }),
    Symbol.asyncIterator)]() {
      const e = [],
        t = [];
      let n = !1;
      return (
        this.on("chunk", (n) => {
          const u = t.shift();
          u ? u.resolve(n) : e.push(n);
        }),
        this.on("end", () => {
          n = !0;
          for (const e of t) e.resolve(void 0);
          t.length = 0;
        }),
        this.on("abort", (e) => {
          n = !0;
          for (const n of t) n.reject(e);
          t.length = 0;
        }),
        this.on("error", (e) => {
          n = !0;
          for (const n of t) n.reject(e);
          t.length = 0;
        }),
        {
          next: async () => {
            if (!e.length)
              return n
                ? { value: void 0, done: !0 }
                : new Promise((e, n) => t.push({ resolve: e, reject: n })).then(
                    (e) =>
                      e ? { value: e, done: !1 } : { value: void 0, done: !0 }
                  );
            return { value: e.shift(), done: !1 };
          },
          return: async () => (this.abort(), { value: void 0, done: !0 }),
        }
      );
    }
    toReadableStream() {
      return new po(
        this[Symbol.asyncIterator].bind(this),
        this.controller
      ).toReadableStream();
    }
  }
  function il(e) {
    return JSON.stringify(e);
  }
  function ll(e) {}
  function al(e) {}
  class sl extends ol {
    static fromReadableStream(e) {
      const t = new sl(null);
      return t._run(() => t._fromReadableStream(e)), t;
    }
    static runTools(e, t, n) {
      const u = new sl(t),
        r = h(
          h({}, n),
          {},
          {
            headers: h(
              h({}, null === n || void 0 === n ? void 0 : n.headers),
              {},
              { "X-Stainless-Helper-Method": "runTools" }
            ),
          }
        );
      return u._run(() => u._runTools(e, t, r)), u;
    }
  }
  class cl extends zo {
    constructor() {
      super(...arguments), (this.messages = new Wo(this._client));
    }
    create(e, t) {
      var n;
      return this._client.post(
        "/chat/completions",
        h(
          h({ body: e }, t),
          {},
          { stream: null !== (n = e.stream) && void 0 !== n && n }
        )
      );
    }
    retrieve(e, t) {
      return this._client.get(
        qo(nl || (nl = Mo(["/chat/completions/", ""])), e),
        t
      );
    }
    update(e, t, n) {
      return this._client.post(
        qo(ul || (ul = Mo(["/chat/completions/", ""])), e),
        h({ body: t }, n)
      );
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList(
        "/chat/completions",
        bo,
        h({ query: e }, t)
      );
    }
    delete(e, t) {
      return this._client.delete(
        qo(rl || (rl = Mo(["/chat/completions/", ""])), e),
        t
      );
    }
    parse(e, t) {
      return (
        (function (e) {
          for (const t of null !== e && void 0 !== e ? e : []) {
            if ("function" !== t.type)
              throw new Ku(
                "Currently only `function` tool types support auto-parsing; Received `".concat(
                  t.type,
                  "`"
                )
              );
            if (!0 !== t.function.strict)
              throw new Ku(
                "The `".concat(
                  t.function.name,
                  "` tool is not marked with `strict: true`. Only strict function tools can be auto-parsed"
                )
              );
          }
        })(e.tools),
        this._client.chat.completions
          .create(
            e,
            h(
              h({}, t),
              {},
              {
                headers: h(
                  h({}, null === t || void 0 === t ? void 0 : t.headers),
                  {},
                  { "X-Stainless-Helper-Method": "chat.completions.parse" }
                ),
              }
            )
          )
          ._thenUnwrap((t) => Xo(t, e))
      );
    }
    runTools(e, t) {
      return e.stream
        ? sl.runTools(this._client, e, t)
        : Si.runTools(this._client, e, t);
    }
    stream(e, t) {
      return ol.createChatCompletion(this._client, e, t);
    }
  }
  cl.Messages = Wo;
  class dl extends zo {
    constructor() {
      super(...arguments), (this.completions = new cl(this._client));
    }
  }
  dl.Completions = cl;
  const fl = Symbol("brand.privateNullableHeaders");
  function* pl(e) {
    if (!e) return;
    if (fl in e) {
      const { values: t, nulls: n } = e;
      yield* t.entries();
      for (const e of n) yield [e, null];
      return;
    }
    let t,
      n = !1;
    e instanceof Headers
      ? (t = e.entries())
      : fr(e)
      ? (t = e)
      : ((n = !0), (t = Object.entries(null !== e && void 0 !== e ? e : {})));
    for (let u of t) {
      const e = u[0];
      if ("string" !== typeof e)
        throw new TypeError("expected header name to be a string");
      const t = fr(u[1]) ? u[1] : [u[1]];
      let r = !1;
      for (const u of t)
        void 0 !== u && (n && !r && ((r = !0), yield [e, null]), yield [e, u]);
    }
  }
  const hl = (e) => {
    const t = new Headers(),
      n = new Set();
    for (const u of e) {
      const e = new Set();
      for (const [r, o] of pl(u)) {
        const u = r.toLowerCase();
        e.has(u) || (t.delete(r), e.add(u)),
          null === o ? (t.delete(r), n.add(u)) : (t.append(r, o), n.delete(u));
      }
    }
    return { [fl]: !0, values: t, nulls: n };
  };
  class Dl extends zo {
    create(e, t) {
      return this._client.post(
        "/audio/speech",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { Accept: "application/octet-stream" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
            __binaryResponse: !0,
          }
        )
      );
    }
  }
  class ml extends zo {
    create(e, t) {
      var n;
      return this._client.post(
        "/audio/transcriptions",
        _o(
          h(
            h({ body: e }, t),
            {},
            {
              stream: null !== (n = e.stream) && void 0 !== n && n,
              __metadata: { model: e.model },
            }
          ),
          this._client
        )
      );
    }
  }
  class gl extends zo {
    create(e, t) {
      return this._client.post(
        "/audio/translations",
        _o(
          h(h({ body: e }, t), {}, { __metadata: { model: e.model } }),
          this._client
        )
      );
    }
  }
  class yl extends zo {
    constructor() {
      super(...arguments),
        (this.transcriptions = new ml(this._client)),
        (this.translations = new gl(this._client)),
        (this.speech = new Dl(this._client));
    }
  }
  var vl, Fl, Cl, El, bl, Al, wl, kl, xl;
  (yl.Transcriptions = ml), (yl.Translations = gl), (yl.Speech = Dl);
  class Sl extends zo {
    create(e, t) {
      return this._client.post("/batches", h({ body: e }, t));
    }
    retrieve(e, t) {
      return this._client.get(qo(vl || (vl = Mo(["/batches/", ""])), e), t);
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList("/batches", bo, h({ query: e }, t));
    }
    cancel(e, t) {
      return this._client.post(
        qo(Fl || (Fl = Mo(["/batches/", "/cancel"])), e),
        t
      );
    }
  }
  class Bl extends zo {
    create(e, t) {
      return this._client.post(
        "/assistants",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    retrieve(e, t) {
      return this._client.get(
        qo(Cl || (Cl = Mo(["/assistants/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    update(e, t, n) {
      return this._client.post(
        qo(El || (El = Mo(["/assistants/", ""])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList(
        "/assistants",
        bo,
        h(
          h({ query: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    delete(e, t) {
      return this._client.delete(
        qo(bl || (bl = Mo(["/assistants/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
  }
  class _l extends zo {
    create(e, t) {
      return this._client.post(
        "/realtime/sessions",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
  }
  class Pl extends zo {
    create(e, t) {
      return this._client.post(
        "/realtime/transcription_sessions",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
  }
  class Tl extends zo {
    constructor() {
      super(...arguments),
        (this.sessions = new _l(this._client)),
        (this.transcriptionSessions = new Pl(this._client));
    }
  }
  (Tl.Sessions = _l), (Tl.TranscriptionSessions = Pl);
  class Ol extends zo {
    create(e, t) {
      return this._client.post(
        "/chatkit/sessions",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "chatkit_beta=v1" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    cancel(e, t) {
      return this._client.post(
        qo(Al || (Al = Mo(["/chatkit/sessions/", "/cancel"])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "chatkit_beta=v1" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
  }
  class Il extends zo {
    retrieve(e, t) {
      return this._client.get(
        qo(wl || (wl = Mo(["/chatkit/threads/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "chatkit_beta=v1" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList(
        "/chatkit/threads",
        Ao,
        h(
          h({ query: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "chatkit_beta=v1" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    delete(e, t) {
      return this._client.delete(
        qo(kl || (kl = Mo(["/chatkit/threads/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "chatkit_beta=v1" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    listItems(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(xl || (xl = Mo(["/chatkit/threads/", "/items"])), e),
        Ao,
        h(
          h({ query: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "chatkit_beta=v1" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  class Nl extends zo {
    constructor() {
      super(...arguments),
        (this.sessions = new Ol(this._client)),
        (this.threads = new Il(this._client));
    }
  }
  (Nl.Sessions = Ol), (Nl.Threads = Il);
  const Ll = ["thread_id"];
  var Rl, zl, Ml, jl, Ul, Hl, ql;
  class Vl extends zo {
    create(e, t, n) {
      return this._client.post(
        qo(Rl || (Rl = Mo(["/threads/", "/messages"])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    retrieve(e, t, n) {
      const { thread_id: u } = t;
      return this._client.get(
        qo(zl || (zl = Mo(["/threads/", "/messages/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    update(e, t, n) {
      const { thread_id: u } = t,
        r = Ln(t, Ll);
      return this._client.post(
        qo(Ml || (Ml = Mo(["/threads/", "/messages/", ""])), u, e),
        h(
          h({ body: r }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(jl || (jl = Mo(["/threads/", "/messages"])), e),
        bo,
        h(
          h({ query: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    delete(e, t, n) {
      const { thread_id: u } = t;
      return this._client.delete(
        qo(Ul || (Ul = Mo(["/threads/", "/messages/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  const Wl = ["thread_id", "run_id"],
    $l = ["thread_id"];
  class Ql extends zo {
    retrieve(e, t, n) {
      const { thread_id: u, run_id: r } = t,
        o = Ln(t, Wl);
      return this._client.get(
        qo(Hl || (Hl = Mo(["/threads/", "/runs/", "/steps/", ""])), u, r, e),
        h(
          h({ query: o }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    list(e, t, n) {
      const { thread_id: u } = t,
        r = Ln(t, $l);
      return this._client.getAPIList(
        qo(ql || (ql = Mo(["/threads/", "/runs/", "/steps"])), u, e),
        bo,
        h(
          h({ query: r }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  const Kl = (e) => {
    var t, n, u, r;
    return "undefined" !== typeof globalThis.process
      ? null !==
          (t =
            null === (n = globalThis.process.env) ||
            void 0 === n ||
            null === (n = n[e]) ||
            void 0 === n
              ? void 0
              : n.trim()) && void 0 !== t
        ? t
        : void 0
      : "undefined" !== typeof globalThis.Deno
      ? null === (u = globalThis.Deno.env) ||
        void 0 === u ||
        null === (r = u.get) ||
        void 0 === r ||
        null === (r = r.call(u, e)) ||
        void 0 === r
        ? void 0
        : r.trim()
      : void 0;
  };
  var Xl,
    Yl,
    Jl,
    Gl,
    Zl,
    ea,
    ta,
    na,
    ua,
    ra,
    oa,
    ia,
    la,
    aa,
    sa,
    ca,
    da,
    fa,
    pa,
    ha,
    Da,
    ma,
    ga,
    ya,
    va,
    Fa,
    Ca,
    Ea,
    ba;
  class Aa extends Di {
    constructor() {
      super(...arguments),
        Xl.add(this),
        Jl.set(this, []),
        Gl.set(this, {}),
        Zl.set(this, {}),
        ea.set(this, void 0),
        ta.set(this, void 0),
        na.set(this, void 0),
        ua.set(this, void 0),
        ra.set(this, void 0),
        oa.set(this, void 0),
        ia.set(this, void 0),
        la.set(this, void 0),
        aa.set(this, void 0);
    }
    [((Jl = new WeakMap()),
    (Gl = new WeakMap()),
    (Zl = new WeakMap()),
    (ea = new WeakMap()),
    (ta = new WeakMap()),
    (na = new WeakMap()),
    (ua = new WeakMap()),
    (ra = new WeakMap()),
    (oa = new WeakMap()),
    (ia = new WeakMap()),
    (la = new WeakMap()),
    (aa = new WeakMap()),
    (Xl = new WeakSet()),
    Symbol.asyncIterator)]() {
      const e = [],
        t = [];
      let n = !1;
      return (
        this.on("event", (n) => {
          const u = t.shift();
          u ? u.resolve(n) : e.push(n);
        }),
        this.on("end", () => {
          n = !0;
          for (const e of t) e.resolve(void 0);
          t.length = 0;
        }),
        this.on("abort", (e) => {
          n = !0;
          for (const n of t) n.reject(e);
          t.length = 0;
        }),
        this.on("error", (e) => {
          n = !0;
          for (const n of t) n.reject(e);
          t.length = 0;
        }),
        {
          next: async () => {
            if (!e.length)
              return n
                ? { value: void 0, done: !0 }
                : new Promise((e, n) => t.push({ resolve: e, reject: n })).then(
                    (e) =>
                      e ? { value: e, done: !1 } : { value: void 0, done: !0 }
                  );
            return { value: e.shift(), done: !1 };
          },
          return: async () => (this.abort(), { value: void 0, done: !0 }),
        }
      );
    }
    static fromReadableStream(e) {
      const t = new Yl();
      return t._run(() => t._fromReadableStream(e)), t;
    }
    async _fromReadableStream(e, t) {
      var n;
      const u = null === t || void 0 === t ? void 0 : t.signal;
      u &&
        (u.aborted && this.controller.abort(),
        u.addEventListener("abort", () => this.controller.abort())),
        this._connected();
      const r = po.fromReadableStream(e, this.controller);
      var o,
        i = !1,
        l = !1;
      try {
        for (var a, s = jr(r); (i = !(a = await s.next()).done); i = !1) {
          const e = a.value;
          Vu(this, Xl, "m", sa).call(this, e);
        }
      } catch (c) {
        (l = !0), (o = c);
      } finally {
        try {
          i && null != s.return && (await s.return());
        } finally {
          if (l) throw o;
        }
      }
      if (null !== (n = r.controller.signal) && void 0 !== n && n.aborted)
        throw new Yu();
      return this._addRun(Vu(this, Xl, "m", ca).call(this));
    }
    toReadableStream() {
      return new po(
        this[Symbol.asyncIterator].bind(this),
        this.controller
      ).toReadableStream();
    }
    static createToolAssistantStream(e, t, n, u) {
      const r = new Yl();
      return (
        r._run(() =>
          r._runToolAssistantStream(
            e,
            t,
            n,
            h(
              h({}, u),
              {},
              {
                headers: h(
                  h({}, null === u || void 0 === u ? void 0 : u.headers),
                  {},
                  { "X-Stainless-Helper-Method": "stream" }
                ),
              }
            )
          )
        ),
        r
      );
    }
    async _createToolAssistantStream(e, t, n, u) {
      var r;
      const o = null === u || void 0 === u ? void 0 : u.signal;
      o &&
        (o.aborted && this.controller.abort(),
        o.addEventListener("abort", () => this.controller.abort()));
      const i = h(h({}, n), {}, { stream: !0 }),
        l = await e.submitToolOutputs(
          t,
          i,
          h(h({}, u), {}, { signal: this.controller.signal })
        );
      this._connected();
      var a,
        s = !1,
        c = !1;
      try {
        for (var d, f = jr(l); (s = !(d = await f.next()).done); s = !1) {
          const e = d.value;
          Vu(this, Xl, "m", sa).call(this, e);
        }
      } catch (p) {
        (c = !0), (a = p);
      } finally {
        try {
          s && null != f.return && (await f.return());
        } finally {
          if (c) throw a;
        }
      }
      if (null !== (r = l.controller.signal) && void 0 !== r && r.aborted)
        throw new Yu();
      return this._addRun(Vu(this, Xl, "m", ca).call(this));
    }
    static createThreadAssistantStream(e, t, n) {
      const u = new Yl();
      return (
        u._run(() =>
          u._threadAssistantStream(
            e,
            t,
            h(
              h({}, n),
              {},
              {
                headers: h(
                  h({}, null === n || void 0 === n ? void 0 : n.headers),
                  {},
                  { "X-Stainless-Helper-Method": "stream" }
                ),
              }
            )
          )
        ),
        u
      );
    }
    static createAssistantStream(e, t, n, u) {
      const r = new Yl();
      return (
        r._run(() =>
          r._runAssistantStream(
            e,
            t,
            n,
            h(
              h({}, u),
              {},
              {
                headers: h(
                  h({}, null === u || void 0 === u ? void 0 : u.headers),
                  {},
                  { "X-Stainless-Helper-Method": "stream" }
                ),
              }
            )
          )
        ),
        r
      );
    }
    currentEvent() {
      return Vu(this, ia, "f");
    }
    currentRun() {
      return Vu(this, la, "f");
    }
    currentMessageSnapshot() {
      return Vu(this, ea, "f");
    }
    currentRunStepSnapshot() {
      return Vu(this, aa, "f");
    }
    async finalRunSteps() {
      return await this.done(), Object.values(Vu(this, Gl, "f"));
    }
    async finalMessages() {
      return await this.done(), Object.values(Vu(this, Zl, "f"));
    }
    async finalRun() {
      if ((await this.done(), !Vu(this, ta, "f")))
        throw Error("Final run was not received.");
      return Vu(this, ta, "f");
    }
    async _createThreadAssistantStream(e, t, n) {
      var u;
      const r = null === n || void 0 === n ? void 0 : n.signal;
      r &&
        (r.aborted && this.controller.abort(),
        r.addEventListener("abort", () => this.controller.abort()));
      const o = h(h({}, t), {}, { stream: !0 }),
        i = await e.createAndRun(
          o,
          h(h({}, n), {}, { signal: this.controller.signal })
        );
      this._connected();
      var l,
        a = !1,
        s = !1;
      try {
        for (var c, d = jr(i); (a = !(c = await d.next()).done); a = !1) {
          const e = c.value;
          Vu(this, Xl, "m", sa).call(this, e);
        }
      } catch (f) {
        (s = !0), (l = f);
      } finally {
        try {
          a && null != d.return && (await d.return());
        } finally {
          if (s) throw l;
        }
      }
      if (null !== (u = i.controller.signal) && void 0 !== u && u.aborted)
        throw new Yu();
      return this._addRun(Vu(this, Xl, "m", ca).call(this));
    }
    async _createAssistantStream(e, t, n, u) {
      var r;
      const o = null === u || void 0 === u ? void 0 : u.signal;
      o &&
        (o.aborted && this.controller.abort(),
        o.addEventListener("abort", () => this.controller.abort()));
      const i = h(h({}, n), {}, { stream: !0 }),
        l = await e.create(
          t,
          i,
          h(h({}, u), {}, { signal: this.controller.signal })
        );
      this._connected();
      var a,
        s = !1,
        c = !1;
      try {
        for (var d, f = jr(l); (s = !(d = await f.next()).done); s = !1) {
          const e = d.value;
          Vu(this, Xl, "m", sa).call(this, e);
        }
      } catch (p) {
        (c = !0), (a = p);
      } finally {
        try {
          s && null != f.return && (await f.return());
        } finally {
          if (c) throw a;
        }
      }
      if (null !== (r = l.controller.signal) && void 0 !== r && r.aborted)
        throw new Yu();
      return this._addRun(Vu(this, Xl, "m", ca).call(this));
    }
    static accumulateDelta(e, t) {
      for (const [n, u] of Object.entries(t)) {
        if (!e.hasOwnProperty(n)) {
          e[n] = u;
          continue;
        }
        let t = e[n];
        if (null !== t && void 0 !== t)
          if ("index" !== n && "type" !== n) {
            if ("string" === typeof t && "string" === typeof u) t += u;
            else if ("number" === typeof t && "number" === typeof u) t += u;
            else {
              if (!hr(t) || !hr(u)) {
                if (Array.isArray(t) && Array.isArray(u)) {
                  if (
                    t.every(
                      (e) => "string" === typeof e || "number" === typeof e
                    )
                  ) {
                    t.push(...u);
                    continue;
                  }
                  for (const e of u) {
                    if (!hr(e))
                      throw new Error(
                        "Expected array delta entry to be an object but got: ".concat(
                          e
                        )
                      );
                    const n = e.index;
                    if (null == n)
                      throw (
                        (console.error(e),
                        new Error(
                          "Expected array delta entry to have an `index` property"
                        ))
                      );
                    if ("number" !== typeof n)
                      throw new Error(
                        "Expected array delta entry `index` property to be a number but got ".concat(
                          n
                        )
                      );
                    const u = t[n];
                    null == u ? t.push(e) : (t[n] = this.accumulateDelta(u, e));
                  }
                  continue;
                }
                throw Error(
                  "Unhandled record type: "
                    .concat(n, ", deltaValue: ")
                    .concat(u, ", accValue: ")
                    .concat(t)
                );
              }
              t = this.accumulateDelta(t, u);
            }
            e[n] = t;
          } else e[n] = u;
        else e[n] = u;
      }
      return e;
    }
    _addRun(e) {
      return e;
    }
    async _threadAssistantStream(e, t, n) {
      return await this._createThreadAssistantStream(t, e, n);
    }
    async _runAssistantStream(e, t, n, u) {
      return await this._createAssistantStream(t, e, n, u);
    }
    async _runToolAssistantStream(e, t, n, u) {
      return await this._createToolAssistantStream(t, e, n, u);
    }
  }
  (Yl = Aa),
    (sa = function (e) {
      if (!this.ended)
        switch (
          (qu(this, ia, e, "f"), Vu(this, Xl, "m", pa).call(this, e), e.event)
        ) {
          case "thread.created":
            break;
          case "thread.run.created":
          case "thread.run.queued":
          case "thread.run.in_progress":
          case "thread.run.requires_action":
          case "thread.run.completed":
          case "thread.run.incomplete":
          case "thread.run.failed":
          case "thread.run.cancelling":
          case "thread.run.cancelled":
          case "thread.run.expired":
            Vu(this, Xl, "m", ga).call(this, e);
            break;
          case "thread.run.step.created":
          case "thread.run.step.in_progress":
          case "thread.run.step.delta":
          case "thread.run.step.completed":
          case "thread.run.step.failed":
          case "thread.run.step.cancelled":
          case "thread.run.step.expired":
            Vu(this, Xl, "m", fa).call(this, e);
            break;
          case "thread.message.created":
          case "thread.message.in_progress":
          case "thread.message.delta":
          case "thread.message.completed":
          case "thread.message.incomplete":
            Vu(this, Xl, "m", da).call(this, e);
            break;
          case "error":
            throw new Error(
              "Encountered an error event in event processing - errors should be processed earlier"
            );
        }
    }),
    (ca = function () {
      if (this.ended) throw new Ku("stream has ended, this shouldn't happen");
      if (!Vu(this, ta, "f")) throw Error("Final run has not been received");
      return Vu(this, ta, "f");
    }),
    (da = function (e) {
      const [t, n] = Vu(this, Xl, "m", Da).call(this, e, Vu(this, ea, "f"));
      qu(this, ea, t, "f"), (Vu(this, Zl, "f")[t.id] = t);
      for (const u of n) {
        const e = t.content[u.index];
        "text" == (null === e || void 0 === e ? void 0 : e.type) &&
          this._emit("textCreated", e.text);
      }
      switch (e.event) {
        case "thread.message.created":
          this._emit("messageCreated", e.data);
          break;
        case "thread.message.in_progress":
          break;
        case "thread.message.delta":
          if (
            (this._emit("messageDelta", e.data.delta, t), e.data.delta.content)
          )
            for (const n of e.data.delta.content) {
              if ("text" == n.type && n.text) {
                let e = n.text,
                  u = t.content[n.index];
                if (!u || "text" != u.type)
                  throw Error(
                    "The snapshot associated with this text delta is not text or missing"
                  );
                this._emit("textDelta", e, u.text);
              }
              if (n.index != Vu(this, na, "f")) {
                if (Vu(this, ua, "f"))
                  switch (Vu(this, ua, "f").type) {
                    case "text":
                      this._emit(
                        "textDone",
                        Vu(this, ua, "f").text,
                        Vu(this, ea, "f")
                      );
                      break;
                    case "image_file":
                      this._emit(
                        "imageFileDone",
                        Vu(this, ua, "f").image_file,
                        Vu(this, ea, "f")
                      );
                  }
                qu(this, na, n.index, "f");
              }
              qu(this, ua, t.content[n.index], "f");
            }
          break;
        case "thread.message.completed":
        case "thread.message.incomplete":
          if (void 0 !== Vu(this, na, "f")) {
            const t = e.data.content[Vu(this, na, "f")];
            if (t)
              switch (t.type) {
                case "image_file":
                  this._emit("imageFileDone", t.image_file, Vu(this, ea, "f"));
                  break;
                case "text":
                  this._emit("textDone", t.text, Vu(this, ea, "f"));
              }
          }
          Vu(this, ea, "f") && this._emit("messageDone", e.data),
            qu(this, ea, void 0, "f");
      }
    }),
    (fa = function (e) {
      const t = Vu(this, Xl, "m", ha).call(this, e);
      switch ((qu(this, aa, t, "f"), e.event)) {
        case "thread.run.step.created":
          this._emit("runStepCreated", e.data);
          break;
        case "thread.run.step.delta":
          const n = e.data.delta;
          if (
            n.step_details &&
            "tool_calls" == n.step_details.type &&
            n.step_details.tool_calls &&
            "tool_calls" == t.step_details.type
          )
            for (const e of n.step_details.tool_calls)
              e.index == Vu(this, ra, "f")
                ? this._emit(
                    "toolCallDelta",
                    e,
                    t.step_details.tool_calls[e.index]
                  )
                : (Vu(this, oa, "f") &&
                    this._emit("toolCallDone", Vu(this, oa, "f")),
                  qu(this, ra, e.index, "f"),
                  qu(this, oa, t.step_details.tool_calls[e.index], "f"),
                  Vu(this, oa, "f") &&
                    this._emit("toolCallCreated", Vu(this, oa, "f")));
          this._emit("runStepDelta", e.data.delta, t);
          break;
        case "thread.run.step.completed":
        case "thread.run.step.failed":
        case "thread.run.step.cancelled":
        case "thread.run.step.expired":
          qu(this, aa, void 0, "f");
          "tool_calls" == e.data.step_details.type &&
            Vu(this, oa, "f") &&
            (this._emit("toolCallDone", Vu(this, oa, "f")),
            qu(this, oa, void 0, "f")),
            this._emit("runStepDone", e.data, t);
      }
    }),
    (pa = function (e) {
      Vu(this, Jl, "f").push(e), this._emit("event", e);
    }),
    (ha = function (e) {
      switch (e.event) {
        case "thread.run.step.created":
          return (Vu(this, Gl, "f")[e.data.id] = e.data), e.data;
        case "thread.run.step.delta":
          let t = Vu(this, Gl, "f")[e.data.id];
          if (!t)
            throw Error(
              "Received a RunStepDelta before creation of a snapshot"
            );
          let n = e.data;
          if (n.delta) {
            const u = Yl.accumulateDelta(t, n.delta);
            Vu(this, Gl, "f")[e.data.id] = u;
          }
          return Vu(this, Gl, "f")[e.data.id];
        case "thread.run.step.completed":
        case "thread.run.step.failed":
        case "thread.run.step.cancelled":
        case "thread.run.step.expired":
        case "thread.run.step.in_progress":
          Vu(this, Gl, "f")[e.data.id] = e.data;
      }
      if (Vu(this, Gl, "f")[e.data.id]) return Vu(this, Gl, "f")[e.data.id];
      throw new Error("No snapshot available");
    }),
    (Da = function (e, t) {
      let n = [];
      switch (e.event) {
        case "thread.message.created":
          return [e.data, n];
        case "thread.message.delta":
          if (!t)
            throw Error(
              "Received a delta with no existing snapshot (there should be one from message creation)"
            );
          let u = e.data;
          if (u.delta.content)
            for (const e of u.delta.content)
              if (e.index in t.content) {
                let n = t.content[e.index];
                t.content[e.index] = Vu(this, Xl, "m", ma).call(this, e, n);
              } else (t.content[e.index] = e), n.push(e);
          return [t, n];
        case "thread.message.in_progress":
        case "thread.message.completed":
        case "thread.message.incomplete":
          if (t) return [t, n];
          throw Error(
            "Received thread message event with no existing snapshot"
          );
      }
      throw Error("Tried to accumulate a non-message event");
    }),
    (ma = function (e, t) {
      return Yl.accumulateDelta(t, e);
    }),
    (ga = function (e) {
      switch ((qu(this, la, e.data, "f"), e.event)) {
        case "thread.run.created":
        case "thread.run.queued":
        case "thread.run.in_progress":
        case "thread.run.cancelling":
          break;
        case "thread.run.requires_action":
        case "thread.run.cancelled":
        case "thread.run.failed":
        case "thread.run.completed":
        case "thread.run.expired":
        case "thread.run.incomplete":
          qu(this, ta, e.data, "f"),
            Vu(this, oa, "f") &&
              (this._emit("toolCallDone", Vu(this, oa, "f")),
              qu(this, oa, void 0, "f"));
      }
    });
  const wa = ["include"],
    ka = ["thread_id"],
    xa = ["thread_id"];
  class Sa extends zo {
    constructor() {
      super(...arguments), (this.steps = new Ql(this._client));
    }
    create(e, t, n) {
      var u;
      const { include: r } = t,
        o = Ln(t, wa);
      return this._client.post(
        qo(ya || (ya = Mo(["/threads/", "/runs"])), e),
        h(
          h({ query: { include: r }, body: o }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
            stream: null !== (u = t.stream) && void 0 !== u && u,
          }
        )
      );
    }
    retrieve(e, t, n) {
      const { thread_id: u } = t;
      return this._client.get(
        qo(va || (va = Mo(["/threads/", "/runs/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    update(e, t, n) {
      const { thread_id: u } = t,
        r = Ln(t, ka);
      return this._client.post(
        qo(Fa || (Fa = Mo(["/threads/", "/runs/", ""])), u, e),
        h(
          h({ body: r }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(Ca || (Ca = Mo(["/threads/", "/runs"])), e),
        bo,
        h(
          h({ query: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    cancel(e, t, n) {
      const { thread_id: u } = t;
      return this._client.post(
        qo(Ea || (Ea = Mo(["/threads/", "/runs/", "/cancel"])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    async createAndPoll(e, t, n) {
      const u = await this.create(e, t, n);
      return await this.poll(u.id, { thread_id: e }, n);
    }
    createAndStream(e, t, n) {
      return Aa.createAssistantStream(e, this._client.beta.threads.runs, t, n);
    }
    async poll(e, t, n) {
      var u, r;
      const o = hl([
        null === n || void 0 === n ? void 0 : n.headers,
        {
          "X-Stainless-Poll-Helper": "true",
          "X-Stainless-Custom-Poll-Interval":
            null !==
              (u =
                null === n ||
                void 0 === n ||
                null === (r = n.pollIntervalMs) ||
                void 0 === r
                  ? void 0
                  : r.toString()) && void 0 !== u
              ? u
              : void 0,
        },
      ]);
      for (;;) {
        const { data: u, response: r } = await this.retrieve(
          e,
          t,
          h(
            h({}, n),
            {},
            {
              headers: h(
                h({}, null === n || void 0 === n ? void 0 : n.headers),
                o
              ),
            }
          )
        ).withResponse();
        switch (u.status) {
          case "queued":
          case "in_progress":
          case "cancelling":
            let e = 5e3;
            if (null !== n && void 0 !== n && n.pollIntervalMs)
              e = n.pollIntervalMs;
            else {
              const t = r.headers.get("openai-poll-after-ms");
              if (t) {
                const n = parseInt(t);
                isNaN(n) || (e = n);
              }
            }
            await Dr(e);
            break;
          case "requires_action":
          case "incomplete":
          case "cancelled":
          case "completed":
          case "failed":
          case "expired":
            return u;
        }
      }
    }
    stream(e, t, n) {
      return Aa.createAssistantStream(e, this._client.beta.threads.runs, t, n);
    }
    submitToolOutputs(e, t, n) {
      var u;
      const { thread_id: r } = t,
        o = Ln(t, xa);
      return this._client.post(
        qo(
          ba || (ba = Mo(["/threads/", "/runs/", "/submit_tool_outputs"])),
          r,
          e
        ),
        h(
          h({ body: o }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
            stream: null !== (u = t.stream) && void 0 !== u && u,
          }
        )
      );
    }
    async submitToolOutputsAndPoll(e, t, n) {
      const u = await this.submitToolOutputs(e, t, n);
      return await this.poll(u.id, t, n);
    }
    submitToolOutputsStream(e, t, n) {
      return Aa.createToolAssistantStream(
        e,
        this._client.beta.threads.runs,
        t,
        n
      );
    }
  }
  var Ba, _a, Pa, Ta, Oa, Ia, Na, La, Ra, za, Ma, ja, Ua, Ha;
  Sa.Steps = Ql;
  class qa extends zo {
    constructor() {
      super(...arguments),
        (this.runs = new Sa(this._client)),
        (this.messages = new Vl(this._client));
    }
    create() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.post(
        "/threads",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    retrieve(e, t) {
      return this._client.get(
        qo(Ba || (Ba = Mo(["/threads/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    update(e, t, n) {
      return this._client.post(
        qo(_a || (_a = Mo(["/threads/", ""])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    delete(e, t) {
      return this._client.delete(
        qo(Pa || (Pa = Mo(["/threads/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    createAndRun(e, t) {
      var n;
      return this._client.post(
        "/threads/runs",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
            stream: null !== (n = e.stream) && void 0 !== n && n,
          }
        )
      );
    }
    async createAndRunPoll(e, t) {
      const n = await this.createAndRun(e, t);
      return await this.runs.poll(n.id, { thread_id: n.thread_id }, t);
    }
    createAndRunStream(e, t) {
      return Aa.createThreadAssistantStream(e, this._client.beta.threads, t);
    }
  }
  (qa.Runs = Sa), (qa.Messages = Vl);
  class Va extends zo {
    constructor() {
      super(...arguments),
        (this.realtime = new Tl(this._client)),
        (this.chatkit = new Nl(this._client)),
        (this.assistants = new Bl(this._client)),
        (this.threads = new qa(this._client));
    }
  }
  (Va.Realtime = Tl),
    (Va.ChatKit = Nl),
    (Va.Assistants = Bl),
    (Va.Threads = qa);
  class Wa extends zo {
    create(e, t) {
      var n;
      return this._client.post(
        "/completions",
        h(
          h({ body: e }, t),
          {},
          { stream: null !== (n = e.stream) && void 0 !== n && n }
        )
      );
    }
  }
  class $a extends zo {
    retrieve(e, t, n) {
      const { container_id: u } = t;
      return this._client.get(
        qo(Ta || (Ta = Mo(["/containers/", "/files/", "/content"])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { Accept: "application/binary" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
            __binaryResponse: !0,
          }
        )
      );
    }
  }
  class Qa extends zo {
    constructor() {
      super(...arguments), (this.content = new $a(this._client));
    }
    create(e, t, n) {
      return this._client.post(
        qo(Oa || (Oa = Mo(["/containers/", "/files"])), e),
        _o(h({ body: t }, n), this._client)
      );
    }
    retrieve(e, t, n) {
      const { container_id: u } = t;
      return this._client.get(
        qo(Ia || (Ia = Mo(["/containers/", "/files/", ""])), u, e),
        n
      );
    }
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(Na || (Na = Mo(["/containers/", "/files"])), e),
        bo,
        h({ query: t }, n)
      );
    }
    delete(e, t, n) {
      const { container_id: u } = t;
      return this._client.delete(
        qo(La || (La = Mo(["/containers/", "/files/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  Qa.Content = $a;
  class Ka extends zo {
    constructor() {
      super(...arguments), (this.files = new Qa(this._client));
    }
    create(e, t) {
      return this._client.post("/containers", h({ body: e }, t));
    }
    retrieve(e, t) {
      return this._client.get(qo(Ra || (Ra = Mo(["/containers/", ""])), e), t);
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList("/containers", bo, h({ query: e }, t));
    }
    delete(e, t) {
      return this._client.delete(
        qo(za || (za = Mo(["/containers/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
  }
  Ka.Files = Qa;
  const Xa = ["include"],
    Ya = ["conversation_id"];
  class Ja extends zo {
    create(e, t, n) {
      const { include: u } = t,
        r = Ln(t, Xa);
      return this._client.post(
        qo(Ma || (Ma = Mo(["/conversations/", "/items"])), e),
        h({ query: { include: u }, body: r }, n)
      );
    }
    retrieve(e, t, n) {
      const { conversation_id: u } = t,
        r = Ln(t, Ya);
      return this._client.get(
        qo(ja || (ja = Mo(["/conversations/", "/items/", ""])), u, e),
        h({ query: r }, n)
      );
    }
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(Ua || (Ua = Mo(["/conversations/", "/items"])), e),
        Ao,
        h({ query: t }, n)
      );
    }
    delete(e, t, n) {
      const { conversation_id: u } = t;
      return this._client.delete(
        qo(Ha || (Ha = Mo(["/conversations/", "/items/", ""])), u, e),
        n
      );
    }
  }
  var Ga, Za, es;
  class ts extends zo {
    constructor() {
      super(...arguments), (this.items = new Ja(this._client));
    }
    create() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.post("/conversations", h({ body: e }, t));
    }
    retrieve(e, t) {
      return this._client.get(
        qo(Ga || (Ga = Mo(["/conversations/", ""])), e),
        t
      );
    }
    update(e, t, n) {
      return this._client.post(
        qo(Za || (Za = Mo(["/conversations/", ""])), e),
        h({ body: t }, n)
      );
    }
    delete(e, t) {
      return this._client.delete(
        qo(es || (es = Mo(["/conversations/", ""])), e),
        t
      );
    }
  }
  ts.Items = Ja;
  class ns extends zo {
    create(e, t) {
      const n = !!e.encoding_format;
      let u = n ? e.encoding_format : "base64";
      n &&
        lo(this._client).debug(
          "embeddings/user defined encoding_format:",
          e.encoding_format
        );
      const r = this._client.post(
        "/embeddings",
        h({ body: h(h({}, e), {}, { encoding_format: u }) }, t)
      );
      return n
        ? r
        : (lo(this._client).debug(
            "embeddings/decoding base64 embeddings from base64"
          ),
          r._thenUnwrap(
            (e) => (
              e &&
                e.data &&
                e.data.forEach((e) => {
                  const t = e.embedding;
                  e.embedding = ((e) => {
                    if ("undefined" !== typeof Buffer) {
                      const t = Buffer.from(e, "base64");
                      return Array.from(
                        new Float32Array(
                          t.buffer,
                          t.byteOffset,
                          t.length / Float32Array.BYTES_PER_ELEMENT
                        )
                      );
                    }
                    {
                      const t = atob(e),
                        n = t.length,
                        u = new Uint8Array(n);
                      for (let e = 0; e < n; e++) u[e] = t.charCodeAt(e);
                      return Array.from(new Float32Array(u.buffer));
                    }
                  })(t);
                }),
              e
            )
          ));
    }
  }
  const us = ["eval_id"];
  var rs,
    os,
    is,
    ls,
    as,
    ss,
    cs,
    ds,
    fs,
    ps,
    hs,
    Ds,
    ms,
    gs,
    ys,
    vs,
    Fs,
    Cs,
    Es,
    bs,
    As,
    ws,
    ks,
    xs,
    Ss,
    Bs,
    _s,
    Ps,
    Ts,
    Os,
    Is,
    Ns,
    Ls,
    Rs,
    zs,
    Ms,
    js,
    Us,
    Hs,
    qs,
    Vs,
    Ws,
    $s;
  class Qs extends zo {
    retrieve(e, t, n) {
      const { eval_id: u, run_id: r } = t;
      return this._client.get(
        qo(
          rs || (rs = Mo(["/evals/", "/runs/", "/output_items/", ""])),
          u,
          r,
          e
        ),
        n
      );
    }
    list(e, t, n) {
      const { eval_id: u } = t,
        r = Ln(t, us);
      return this._client.getAPIList(
        qo(os || (os = Mo(["/evals/", "/runs/", "/output_items"])), u, e),
        bo,
        h({ query: r }, n)
      );
    }
  }
  class Ks extends zo {
    constructor() {
      super(...arguments), (this.outputItems = new Qs(this._client));
    }
    create(e, t, n) {
      return this._client.post(
        qo(is || (is = Mo(["/evals/", "/runs"])), e),
        h({ body: t }, n)
      );
    }
    retrieve(e, t, n) {
      const { eval_id: u } = t;
      return this._client.get(
        qo(ls || (ls = Mo(["/evals/", "/runs/", ""])), u, e),
        n
      );
    }
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(as || (as = Mo(["/evals/", "/runs"])), e),
        bo,
        h({ query: t }, n)
      );
    }
    delete(e, t, n) {
      const { eval_id: u } = t;
      return this._client.delete(
        qo(ss || (ss = Mo(["/evals/", "/runs/", ""])), u, e),
        n
      );
    }
    cancel(e, t, n) {
      const { eval_id: u } = t;
      return this._client.post(
        qo(cs || (cs = Mo(["/evals/", "/runs/", ""])), u, e),
        n
      );
    }
  }
  Ks.OutputItems = Qs;
  class Xs extends zo {
    constructor() {
      super(...arguments), (this.runs = new Ks(this._client));
    }
    create(e, t) {
      return this._client.post("/evals", h({ body: e }, t));
    }
    retrieve(e, t) {
      return this._client.get(qo(ds || (ds = Mo(["/evals/", ""])), e), t);
    }
    update(e, t, n) {
      return this._client.post(
        qo(fs || (fs = Mo(["/evals/", ""])), e),
        h({ body: t }, n)
      );
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList("/evals", bo, h({ query: e }, t));
    }
    delete(e, t) {
      return this._client.delete(qo(ps || (ps = Mo(["/evals/", ""])), e), t);
    }
  }
  Xs.Runs = Ks;
  class Ys extends zo {
    create(e, t) {
      return this._client.post("/files", _o(h({ body: e }, t), this._client));
    }
    retrieve(e, t) {
      return this._client.get(qo(hs || (hs = Mo(["/files/", ""])), e), t);
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList("/files", bo, h({ query: e }, t));
    }
    delete(e, t) {
      return this._client.delete(qo(Ds || (Ds = Mo(["/files/", ""])), e), t);
    }
    content(e, t) {
      return this._client.get(
        qo(ms || (ms = Mo(["/files/", "/content"])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { Accept: "application/binary" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
            __binaryResponse: !0,
          }
        )
      );
    }
    async waitForProcessing(e) {
      let { pollInterval: t = 5e3, maxWait: n = 18e5 } =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const u = new Set(["processed", "error", "deleted"]),
        r = Date.now();
      let o = await this.retrieve(e);
      for (; !o.status || !u.has(o.status); )
        if ((await Dr(t), (o = await this.retrieve(e)), Date.now() - r > n))
          throw new Gu({
            message: "Giving up on waiting for file "
              .concat(e, " to finish processing after ")
              .concat(n, " milliseconds."),
          });
      return o;
    }
  }
  class Js extends zo {}
  class Gs extends zo {
    run(e, t) {
      return this._client.post(
        "/fine_tuning/alpha/graders/run",
        h({ body: e }, t)
      );
    }
    validate(e, t) {
      return this._client.post(
        "/fine_tuning/alpha/graders/validate",
        h({ body: e }, t)
      );
    }
  }
  class Zs extends zo {
    constructor() {
      super(...arguments), (this.graders = new Gs(this._client));
    }
  }
  Zs.Graders = Gs;
  class ec extends zo {
    create(e, t, n) {
      return this._client.getAPIList(
        qo(gs || (gs = Mo(["/fine_tuning/checkpoints/", "/permissions"])), e),
        Eo,
        h({ body: t, method: "post" }, n)
      );
    }
    retrieve(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.get(
        qo(ys || (ys = Mo(["/fine_tuning/checkpoints/", "/permissions"])), e),
        h({ query: t }, n)
      );
    }
    delete(e, t, n) {
      const { fine_tuned_model_checkpoint: u } = t;
      return this._client.delete(
        qo(
          vs || (vs = Mo(["/fine_tuning/checkpoints/", "/permissions/", ""])),
          u,
          e
        ),
        n
      );
    }
  }
  class tc extends zo {
    constructor() {
      super(...arguments), (this.permissions = new ec(this._client));
    }
  }
  tc.Permissions = ec;
  class nc extends zo {
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(Fs || (Fs = Mo(["/fine_tuning/jobs/", "/checkpoints"])), e),
        bo,
        h({ query: t }, n)
      );
    }
  }
  class uc extends zo {
    constructor() {
      super(...arguments), (this.checkpoints = new nc(this._client));
    }
    create(e, t) {
      return this._client.post("/fine_tuning/jobs", h({ body: e }, t));
    }
    retrieve(e, t) {
      return this._client.get(
        qo(Cs || (Cs = Mo(["/fine_tuning/jobs/", ""])), e),
        t
      );
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList(
        "/fine_tuning/jobs",
        bo,
        h({ query: e }, t)
      );
    }
    cancel(e, t) {
      return this._client.post(
        qo(Es || (Es = Mo(["/fine_tuning/jobs/", "/cancel"])), e),
        t
      );
    }
    listEvents(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(bs || (bs = Mo(["/fine_tuning/jobs/", "/events"])), e),
        bo,
        h({ query: t }, n)
      );
    }
    pause(e, t) {
      return this._client.post(
        qo(As || (As = Mo(["/fine_tuning/jobs/", "/pause"])), e),
        t
      );
    }
    resume(e, t) {
      return this._client.post(
        qo(ws || (ws = Mo(["/fine_tuning/jobs/", "/resume"])), e),
        t
      );
    }
  }
  uc.Checkpoints = nc;
  class rc extends zo {
    constructor() {
      super(...arguments),
        (this.methods = new Js(this._client)),
        (this.jobs = new uc(this._client)),
        (this.checkpoints = new tc(this._client)),
        (this.alpha = new Zs(this._client));
    }
  }
  (rc.Methods = Js), (rc.Jobs = uc), (rc.Checkpoints = tc), (rc.Alpha = Zs);
  class oc extends zo {}
  class ic extends zo {
    constructor() {
      super(...arguments), (this.graderModels = new oc(this._client));
    }
  }
  ic.GraderModels = oc;
  class lc extends zo {
    createVariation(e, t) {
      return this._client.post(
        "/images/variations",
        _o(h({ body: e }, t), this._client)
      );
    }
    edit(e, t) {
      var n;
      return this._client.post(
        "/images/edits",
        _o(
          h(
            h({ body: e }, t),
            {},
            { stream: null !== (n = e.stream) && void 0 !== n && n }
          ),
          this._client
        )
      );
    }
    generate(e, t) {
      var n;
      return this._client.post(
        "/images/generations",
        h(
          h({ body: e }, t),
          {},
          { stream: null !== (n = e.stream) && void 0 !== n && n }
        )
      );
    }
  }
  class ac extends zo {
    retrieve(e, t) {
      return this._client.get(qo(ks || (ks = Mo(["/models/", ""])), e), t);
    }
    list(e) {
      return this._client.getAPIList("/models", Eo, e);
    }
    delete(e, t) {
      return this._client.delete(qo(xs || (xs = Mo(["/models/", ""])), e), t);
    }
  }
  class sc extends zo {
    create(e, t) {
      return this._client.post("/moderations", h({ body: e }, t));
    }
  }
  class cc extends zo {
    accept(e, t, n) {
      return this._client.post(
        qo(Ss || (Ss = Mo(["/realtime/calls/", "/accept"])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    hangup(e, t) {
      return this._client.post(
        qo(Bs || (Bs = Mo(["/realtime/calls/", "/hangup"])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    refer(e, t, n) {
      return this._client.post(
        qo(_s || (_s = Mo(["/realtime/calls/", "/refer"])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    reject(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.post(
        qo(Ps || (Ps = Mo(["/realtime/calls/", "/reject"])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  class dc extends zo {
    create(e, t) {
      return this._client.post("/realtime/client_secrets", h({ body: e }, t));
    }
  }
  class fc extends zo {
    constructor() {
      super(...arguments),
        (this.clientSecrets = new dc(this._client)),
        (this.calls = new cc(this._client));
    }
  }
  function pc(e, t) {
    return t &&
      (function (e) {
        var t;
        if (Qo(null === (t = e.text) || void 0 === t ? void 0 : t.format))
          return !0;
        return !1;
      })(t)
      ? hc(e, t)
      : h(
          h({}, e),
          {},
          {
            output_parsed: null,
            output: e.output.map((e) =>
              "function_call" === e.type
                ? h(h({}, e), {}, { parsed_arguments: null })
                : "message" === e.type
                ? h(
                    h({}, e),
                    {},
                    {
                      content: e.content.map((e) =>
                        h(h({}, e), {}, { parsed: null })
                      ),
                    }
                  )
                : e
            ),
          }
        );
  }
  function hc(e, t) {
    const n = e.output.map((e) => {
        if ("function_call" === e.type)
          return h(h({}, e), {}, { parsed_arguments: yc(t, e) });
        if ("message" === e.type) {
          const n = e.content.map((e) =>
            "output_text" === e.type
              ? h(h({}, e), {}, { parsed: Dc(t, e.text) })
              : e
          );
          return h(h({}, e), {}, { content: n });
        }
        return e;
      }),
      u = Object.assign({}, e, { output: n });
    return (
      Object.getOwnPropertyDescriptor(e, "output_text") || vc(u),
      Object.defineProperty(u, "output_parsed", {
        enumerable: !0,
        get() {
          for (const e of u.output)
            if ("message" === e.type)
              for (const t of e.content)
                if ("output_text" === t.type && null !== t.parsed)
                  return t.parsed;
          return null;
        },
      }),
      u
    );
  }
  function Dc(e, t) {
    var n, u;
    if (
      "json_schema" !==
      (null === (n = e.text) ||
      void 0 === n ||
      null === (n = n.format) ||
      void 0 === n
        ? void 0
        : n.type)
    )
      return null;
    if (
      "$parseRaw" in (null === (u = e.text) || void 0 === u ? void 0 : u.format)
    ) {
      var r;
      return (
        null === (r = e.text) || void 0 === r ? void 0 : r.format
      ).$parseRaw(t);
    }
    return JSON.parse(t);
  }
  function mc(e) {
    return (
      "auto-parseable-tool" === (null === e || void 0 === e ? void 0 : e.$brand)
    );
  }
  function gc(e, t) {
    return e.find((e) => "function" === e.type && e.name === t);
  }
  function yc(e, t) {
    var n;
    const u = gc(null !== (n = e.tools) && void 0 !== n ? n : [], t.name);
    return h(
      h(h({}, t), t),
      {},
      {
        parsed_arguments: mc(u)
          ? u.$parseRaw(t.arguments)
          : null !== u && void 0 !== u && u.strict
          ? JSON.parse(t.arguments)
          : null,
      }
    );
  }
  function vc(e) {
    const t = [];
    for (const n of e.output)
      if ("message" === n.type)
        for (const e of n.content) "output_text" === e.type && t.push(e.text);
    e.output_text = t.join("");
  }
  (fc.ClientSecrets = dc), (fc.Calls = cc);
  class Fc extends Di {
    constructor(e) {
      super(),
        Ts.add(this),
        Os.set(this, void 0),
        Is.set(this, void 0),
        Ns.set(this, void 0),
        qu(this, Os, e, "f");
    }
    static createResponse(e, t, n) {
      const u = new Fc(t);
      return (
        u._run(() =>
          u._createOrRetrieveResponse(
            e,
            t,
            h(
              h({}, n),
              {},
              {
                headers: h(
                  h({}, null === n || void 0 === n ? void 0 : n.headers),
                  {},
                  { "X-Stainless-Helper-Method": "stream" }
                ),
              }
            )
          )
        ),
        u
      );
    }
    async _createOrRetrieveResponse(e, t, n) {
      var u;
      const r = null === n || void 0 === n ? void 0 : n.signal;
      let o;
      r &&
        (r.aborted && this.controller.abort(),
        r.addEventListener("abort", () => this.controller.abort())),
        Vu(this, Ts, "m", Ls).call(this);
      let i = null;
      var l;
      "response_id" in t
        ? ((o = await e.responses.retrieve(
            t.response_id,
            { stream: !0 },
            h(h({}, n), {}, { signal: this.controller.signal, stream: !0 })
          )),
          (i = null !== (l = t.starting_after) && void 0 !== l ? l : null))
        : (o = await e.responses.create(
            h(h({}, t), {}, { stream: !0 }),
            h(h({}, n), {}, { signal: this.controller.signal })
          ));
      this._connected();
      var a,
        s = !1,
        c = !1;
      try {
        for (var d, f = jr(o); (s = !(d = await f.next()).done); s = !1) {
          const e = d.value;
          Vu(this, Ts, "m", Rs).call(this, e, i);
        }
      } catch (p) {
        (c = !0), (a = p);
      } finally {
        try {
          s && null != f.return && (await f.return());
        } finally {
          if (c) throw a;
        }
      }
      if (null !== (u = o.controller.signal) && void 0 !== u && u.aborted)
        throw new Yu();
      return Vu(this, Ts, "m", zs).call(this);
    }
    [((Os = new WeakMap()),
    (Is = new WeakMap()),
    (Ns = new WeakMap()),
    (Ts = new WeakSet()),
    (Ls = function () {
      this.ended || qu(this, Is, void 0, "f");
    }),
    (Rs = function (e, t) {
      if (this.ended) return;
      const n = (e, n) => {
          (null == t || n.sequence_number > t) && this._emit(e, n);
        },
        u = Vu(this, Ts, "m", Ms).call(this, e);
      switch ((n("event", e), e.type)) {
        case "response.output_text.delta": {
          const t = u.output[e.output_index];
          if (!t)
            throw new Ku("missing output at index ".concat(e.output_index));
          if ("message" === t.type) {
            const u = t.content[e.content_index];
            if (!u)
              throw new Ku("missing content at index ".concat(e.content_index));
            if ("output_text" !== u.type)
              throw new Ku(
                "expected content to be 'output_text', got ".concat(u.type)
              );
            n(
              "response.output_text.delta",
              h(h({}, e), {}, { snapshot: u.text })
            );
          }
          break;
        }
        case "response.function_call_arguments.delta": {
          const t = u.output[e.output_index];
          if (!t)
            throw new Ku("missing output at index ".concat(e.output_index));
          "function_call" === t.type &&
            n(
              "response.function_call_arguments.delta",
              h(h({}, e), {}, { snapshot: t.arguments })
            );
          break;
        }
        default:
          n(e.type, e);
      }
    }),
    (zs = function () {
      if (this.ended) throw new Ku("stream has ended, this shouldn't happen");
      const e = Vu(this, Is, "f");
      if (!e) throw new Ku("request ended without sending any events");
      qu(this, Is, void 0, "f");
      const t = (function (e, t) {
        return pc(e, t);
      })(e, Vu(this, Os, "f"));
      return qu(this, Ns, t, "f"), t;
    }),
    (Ms = function (e) {
      let t = Vu(this, Is, "f");
      if (!t) {
        if ("response.created" !== e.type)
          throw new Ku(
            "When snapshot hasn't been set yet, expected 'response.created' event, got ".concat(
              e.type
            )
          );
        return (t = qu(this, Is, e.response, "f")), t;
      }
      switch (e.type) {
        case "response.output_item.added":
          t.output.push(e.item);
          break;
        case "response.content_part.added": {
          const n = t.output[e.output_index];
          if (!n)
            throw new Ku("missing output at index ".concat(e.output_index));
          const u = n.type,
            r = e.part;
          "message" === u && "reasoning_text" !== r.type
            ? n.content.push(r)
            : "reasoning" === u &&
              "reasoning_text" === r.type &&
              (n.content || (n.content = []), n.content.push(r));
          break;
        }
        case "response.output_text.delta": {
          const n = t.output[e.output_index];
          if (!n)
            throw new Ku("missing output at index ".concat(e.output_index));
          if ("message" === n.type) {
            const t = n.content[e.content_index];
            if (!t)
              throw new Ku("missing content at index ".concat(e.content_index));
            if ("output_text" !== t.type)
              throw new Ku(
                "expected content to be 'output_text', got ".concat(t.type)
              );
            t.text += e.delta;
          }
          break;
        }
        case "response.function_call_arguments.delta": {
          const n = t.output[e.output_index];
          if (!n)
            throw new Ku("missing output at index ".concat(e.output_index));
          "function_call" === n.type && (n.arguments += e.delta);
          break;
        }
        case "response.reasoning_text.delta": {
          const u = t.output[e.output_index];
          if (!u)
            throw new Ku("missing output at index ".concat(e.output_index));
          if ("reasoning" === u.type) {
            var n;
            const t =
              null === (n = u.content) || void 0 === n
                ? void 0
                : n[e.content_index];
            if (!t)
              throw new Ku("missing content at index ".concat(e.content_index));
            if ("reasoning_text" !== t.type)
              throw new Ku(
                "expected content to be 'reasoning_text', got ".concat(t.type)
              );
            t.text += e.delta;
          }
          break;
        }
        case "response.completed":
          qu(this, Is, e.response, "f");
      }
      return t;
    }),
    Symbol.asyncIterator)]() {
      const e = [],
        t = [];
      let n = !1;
      return (
        this.on("event", (n) => {
          const u = t.shift();
          u ? u.resolve(n) : e.push(n);
        }),
        this.on("end", () => {
          n = !0;
          for (const e of t) e.resolve(void 0);
          t.length = 0;
        }),
        this.on("abort", (e) => {
          n = !0;
          for (const n of t) n.reject(e);
          t.length = 0;
        }),
        this.on("error", (e) => {
          n = !0;
          for (const n of t) n.reject(e);
          t.length = 0;
        }),
        {
          next: async () => {
            if (!e.length)
              return n
                ? { value: void 0, done: !0 }
                : new Promise((e, n) => t.push({ resolve: e, reject: n })).then(
                    (e) =>
                      e ? { value: e, done: !1 } : { value: void 0, done: !0 }
                  );
            return { value: e.shift(), done: !1 };
          },
          return: async () => (this.abort(), { value: void 0, done: !0 }),
        }
      );
    }
    async finalResponse() {
      await this.done();
      const e = Vu(this, Ns, "f");
      if (!e) throw new Ku("stream ended without producing a ChatCompletion");
      return e;
    }
  }
  class Cc extends zo {
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(js || (js = Mo(["/responses/", "/input_items"])), e),
        bo,
        h({ query: t }, n)
      );
    }
  }
  class Ec extends zo {
    count() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.post("/responses/input_tokens", h({ body: e }, t));
    }
  }
  class bc extends zo {
    constructor() {
      super(...arguments),
        (this.inputItems = new Cc(this._client)),
        (this.inputTokens = new Ec(this._client));
    }
    create(e, t) {
      var n;
      return this._client
        .post(
          "/responses",
          h(
            h({ body: e }, t),
            {},
            { stream: null !== (n = e.stream) && void 0 !== n && n }
          )
        )
        ._thenUnwrap(
          (e) => ("object" in e && "response" === e.object && vc(e), e)
        );
    }
    retrieve(e) {
      var t;
      let n =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        u = arguments.length > 2 ? arguments[2] : void 0;
      return this._client
        .get(
          qo(Us || (Us = Mo(["/responses/", ""])), e),
          h(
            h({ query: n }, u),
            {},
            {
              stream:
                null !== (t = null === n || void 0 === n ? void 0 : n.stream) &&
                void 0 !== t &&
                t,
            }
          )
        )
        ._thenUnwrap(
          (e) => ("object" in e && "response" === e.object && vc(e), e)
        );
    }
    delete(e, t) {
      return this._client.delete(
        qo(Hs || (Hs = Mo(["/responses/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { Accept: "*/*" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    parse(e, t) {
      return this._client.responses.create(e, t)._thenUnwrap((t) => hc(t, e));
    }
    stream(e, t) {
      return Fc.createResponse(this._client, e, t);
    }
    cancel(e, t) {
      return this._client.post(
        qo(qs || (qs = Mo(["/responses/", "/cancel"])), e),
        t
      );
    }
    compact(e, t) {
      return this._client.post("/responses/compact", h({ body: e }, t));
    }
  }
  (bc.InputItems = Cc), (bc.InputTokens = Ec);
  class Ac extends zo {
    create(e, t, n) {
      return this._client.post(
        qo(Vs || (Vs = Mo(["/uploads/", "/parts"])), e),
        _o(h({ body: t }, n), this._client)
      );
    }
  }
  class wc extends zo {
    constructor() {
      super(...arguments), (this.parts = new Ac(this._client));
    }
    create(e, t) {
      return this._client.post("/uploads", h({ body: e }, t));
    }
    cancel(e, t) {
      return this._client.post(
        qo(Ws || (Ws = Mo(["/uploads/", "/cancel"])), e),
        t
      );
    }
    complete(e, t, n) {
      return this._client.post(
        qo($s || ($s = Mo(["/uploads/", "/complete"])), e),
        h({ body: t }, n)
      );
    }
  }
  wc.Parts = Ac;
  const kc = ["vector_store_id"];
  var xc, Sc, Bc, _c;
  class Pc extends zo {
    create(e, t, n) {
      return this._client.post(
        qo(xc || (xc = Mo(["/vector_stores/", "/file_batches"])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    retrieve(e, t, n) {
      const { vector_store_id: u } = t;
      return this._client.get(
        qo(Sc || (Sc = Mo(["/vector_stores/", "/file_batches/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    cancel(e, t, n) {
      const { vector_store_id: u } = t;
      return this._client.post(
        qo(
          Bc || (Bc = Mo(["/vector_stores/", "/file_batches/", "/cancel"])),
          u,
          e
        ),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    async createAndPoll(e, t, n) {
      const u = await this.create(e, t);
      return await this.poll(e, u.id, n);
    }
    listFiles(e, t, n) {
      const { vector_store_id: u } = t,
        r = Ln(t, kc);
      return this._client.getAPIList(
        qo(
          _c || (_c = Mo(["/vector_stores/", "/file_batches/", "/files"])),
          u,
          e
        ),
        bo,
        h(
          h({ query: r }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    async poll(e, t, n) {
      var u, r;
      const o = hl([
        null === n || void 0 === n ? void 0 : n.headers,
        {
          "X-Stainless-Poll-Helper": "true",
          "X-Stainless-Custom-Poll-Interval":
            null !==
              (u =
                null === n ||
                void 0 === n ||
                null === (r = n.pollIntervalMs) ||
                void 0 === r
                  ? void 0
                  : r.toString()) && void 0 !== u
              ? u
              : void 0,
        },
      ]);
      for (;;) {
        const { data: u, response: r } = await this.retrieve(
          t,
          { vector_store_id: e },
          h(h({}, n), {}, { headers: o })
        ).withResponse();
        switch (u.status) {
          case "in_progress":
            let e = 5e3;
            if (null !== n && void 0 !== n && n.pollIntervalMs)
              e = n.pollIntervalMs;
            else {
              const t = r.headers.get("openai-poll-after-ms");
              if (t) {
                const n = parseInt(t);
                isNaN(n) || (e = n);
              }
            }
            await Dr(e);
            break;
          case "failed":
          case "cancelled":
          case "completed":
            return u;
        }
      }
    }
    async uploadAndPoll(e, t, n) {
      var u;
      let { files: r, fileIds: o = [] } = t;
      if (null == r || 0 == r.length)
        throw new Error(
          "No `files` provided to process. If you've already uploaded files you should use `.createAndPoll()` instead"
        );
      const i =
          null !==
            (u = null === n || void 0 === n ? void 0 : n.maxConcurrency) &&
          void 0 !== u
            ? u
            : 5,
        l = Math.min(i, r.length),
        a = this._client,
        s = r.values(),
        c = [...o];
      const d = Array(l)
        .fill(s)
        .map(async function (e) {
          for (let t of e) {
            const e = await a.files.create(
              { file: t, purpose: "assistants" },
              n
            );
            c.push(e.id);
          }
        });
      return (
        await (async (e) => {
          const t = await Promise.allSettled(e),
            n = t.filter((e) => "rejected" === e.status);
          if (n.length) {
            for (const e of n) console.error(e.reason);
            throw new Error(
              "".concat(n.length, " promise(s) failed - see the above errors")
            );
          }
          const u = [];
          for (const r of t) "fulfilled" === r.status && u.push(r.value);
          return u;
        })(d),
        await this.createAndPoll(e, { file_ids: c })
      );
    }
  }
  const Tc = ["vector_store_id"];
  var Oc, Ic, Nc, Lc, Rc, zc, Mc, jc, Uc, Hc, qc, Vc, Wc, $c, Qc, Kc, Xc;
  class Yc extends zo {
    create(e, t, n) {
      return this._client.post(
        qo(Oc || (Oc = Mo(["/vector_stores/", "/files"])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    retrieve(e, t, n) {
      const { vector_store_id: u } = t;
      return this._client.get(
        qo(Ic || (Ic = Mo(["/vector_stores/", "/files/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    update(e, t, n) {
      const { vector_store_id: u } = t,
        r = Ln(t, Tc);
      return this._client.post(
        qo(Nc || (Nc = Mo(["/vector_stores/", "/files/", ""])), u, e),
        h(
          h({ body: r }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    list(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.getAPIList(
        qo(Lc || (Lc = Mo(["/vector_stores/", "/files"])), e),
        bo,
        h(
          h({ query: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    delete(e, t, n) {
      const { vector_store_id: u } = t;
      return this._client.delete(
        qo(Rc || (Rc = Mo(["/vector_stores/", "/files/", ""])), u, e),
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    async createAndPoll(e, t, n) {
      const u = await this.create(e, t, n);
      return await this.poll(e, u.id, n);
    }
    async poll(e, t, n) {
      var u, r;
      const o = hl([
        null === n || void 0 === n ? void 0 : n.headers,
        {
          "X-Stainless-Poll-Helper": "true",
          "X-Stainless-Custom-Poll-Interval":
            null !==
              (u =
                null === n ||
                void 0 === n ||
                null === (r = n.pollIntervalMs) ||
                void 0 === r
                  ? void 0
                  : r.toString()) && void 0 !== u
              ? u
              : void 0,
        },
      ]);
      for (;;) {
        const u = await this.retrieve(
            t,
            { vector_store_id: e },
            h(h({}, n), {}, { headers: o })
          ).withResponse(),
          r = u.data;
        switch (r.status) {
          case "in_progress":
            let e = 5e3;
            if (null !== n && void 0 !== n && n.pollIntervalMs)
              e = n.pollIntervalMs;
            else {
              const t = u.response.headers.get("openai-poll-after-ms");
              if (t) {
                const n = parseInt(t);
                isNaN(n) || (e = n);
              }
            }
            await Dr(e);
            break;
          case "failed":
          case "completed":
            return r;
        }
      }
    }
    async upload(e, t, n) {
      const u = await this._client.files.create(
        { file: t, purpose: "assistants" },
        n
      );
      return this.create(e, { file_id: u.id }, n);
    }
    async uploadAndPoll(e, t, n) {
      const u = await this.upload(e, t, n);
      return await this.poll(e, u.id, n);
    }
    content(e, t, n) {
      const { vector_store_id: u } = t;
      return this._client.getAPIList(
        qo(zc || (zc = Mo(["/vector_stores/", "/files/", "/content"])), u, e),
        Eo,
        h(
          h({}, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  class Jc extends zo {
    constructor() {
      super(...arguments),
        (this.files = new Yc(this._client)),
        (this.fileBatches = new Pc(this._client));
    }
    create(e, t) {
      return this._client.post(
        "/vector_stores",
        h(
          h({ body: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    retrieve(e, t) {
      return this._client.get(
        qo(Mc || (Mc = Mo(["/vector_stores/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    update(e, t, n) {
      return this._client.post(
        qo(jc || (jc = Mo(["/vector_stores/", ""])), e),
        h(
          h({ body: t }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList(
        "/vector_stores",
        bo,
        h(
          h({ query: e }, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    delete(e, t) {
      return this._client.delete(
        qo(Uc || (Uc = Mo(["/vector_stores/", ""])), e),
        h(
          h({}, t),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === t || void 0 === t ? void 0 : t.headers,
            ]),
          }
        )
      );
    }
    search(e, t, n) {
      return this._client.getAPIList(
        qo(Hc || (Hc = Mo(["/vector_stores/", "/search"])), e),
        Eo,
        h(
          h({ body: t, method: "post" }, n),
          {},
          {
            headers: hl([
              { "OpenAI-Beta": "assistants=v2" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
          }
        )
      );
    }
  }
  (Jc.Files = Yc), (Jc.FileBatches = Pc);
  class Gc extends zo {
    create(e, t) {
      return this._client.post("/videos", Bo(h({ body: e }, t), this._client));
    }
    retrieve(e, t) {
      return this._client.get(qo(qc || (qc = Mo(["/videos/", ""])), e), t);
    }
    list() {
      let e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = arguments.length > 1 ? arguments[1] : void 0;
      return this._client.getAPIList("/videos", Ao, h({ query: e }, t));
    }
    delete(e, t) {
      return this._client.delete(qo(Vc || (Vc = Mo(["/videos/", ""])), e), t);
    }
    downloadContent(e) {
      let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = arguments.length > 2 ? arguments[2] : void 0;
      return this._client.get(
        qo(Wc || (Wc = Mo(["/videos/", "/content"])), e),
        h(
          h({ query: t }, n),
          {},
          {
            headers: hl([
              { Accept: "application/binary" },
              null === n || void 0 === n ? void 0 : n.headers,
            ]),
            __binaryResponse: !0,
          }
        )
      );
    }
    remix(e, t, n) {
      return this._client.post(
        qo($c || ($c = Mo(["/videos/", "/remix"])), e),
        Bo(h({ body: t }, n), this._client)
      );
    }
  }
  class Zc extends zo {
    constructor() {
      super(...arguments), Qc.add(this);
    }
    async unwrap(e, t) {
      let n =
          arguments.length > 2 && void 0 !== arguments[2]
            ? arguments[2]
            : this._client.webhookSecret,
        u =
          arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 300;
      return await this.verifySignature(e, t, n, u), JSON.parse(e);
    }
    async verifySignature(e, t) {
      let n =
          arguments.length > 2 && void 0 !== arguments[2]
            ? arguments[2]
            : this._client.webhookSecret,
        u =
          arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 300;
      if (
        "undefined" === typeof crypto ||
        "function" !== typeof crypto.subtle.importKey ||
        "function" !== typeof crypto.subtle.verify
      )
        throw new Error(
          "Webhook signature verification is only supported when the `crypto` global is defined"
        );
      Vu(this, Qc, "m", Kc).call(this, n);
      const r = hl([t]).values,
        o = Vu(this, Qc, "m", Xc).call(this, r, "webhook-signature"),
        i = Vu(this, Qc, "m", Xc).call(this, r, "webhook-timestamp"),
        l = Vu(this, Qc, "m", Xc).call(this, r, "webhook-id"),
        a = parseInt(i, 10);
      if (isNaN(a)) throw new sr("Invalid webhook timestamp format");
      const s = Math.floor(Date.now() / 1e3);
      if (s - a > u) throw new sr("Webhook timestamp is too old");
      if (a > s + u) throw new sr("Webhook timestamp is too new");
      const c = o
          .split(" ")
          .map((e) => (e.startsWith("v1,") ? e.substring(3) : e)),
        d = n.startsWith("whsec_")
          ? Buffer.from(n.replace("whsec_", ""), "base64")
          : Buffer.from(n, "utf-8"),
        f = l
          ? "".concat(l, ".").concat(i, ".").concat(e)
          : "".concat(i, ".").concat(e),
        p = await crypto.subtle.importKey(
          "raw",
          d,
          { name: "HMAC", hash: "SHA-256" },
          !1,
          ["verify"]
        );
      for (const D of c)
        try {
          const e = Buffer.from(D, "base64");
          if (
            await crypto.subtle.verify(
              "HMAC",
              p,
              e,
              new TextEncoder().encode(f)
            )
          )
            return;
        } catch (h) {
          continue;
        }
      throw new sr(
        "The given webhook signature does not match the expected signature"
      );
    }
  }
  (Qc = new WeakSet()),
    (Kc = function (e) {
      if ("string" !== typeof e || 0 === e.length)
        throw new Error(
          "The webhook secret must either be set using the env var, OPENAI_WEBHOOK_SECRET, on the client class, OpenAI({ webhookSecret: '123' }), or passed to this function"
        );
    }),
    (Xc = function (e, t) {
      if (!e) throw new Error("Headers are required");
      const n = e.get(t);
      if (null === n || void 0 === n)
        throw new Error("Missing required header: ".concat(t));
      return n;
    });
  const ed = ["baseURL", "apiKey", "organization", "project", "webhookSecret"],
    td = ["signal", "method"];
  var nd, ud, rd, od;
  class id {
    constructor() {
      var e, t, n, u, r, o, i, l, a;
      let s =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        {
          baseURL: c = Kl("OPENAI_BASE_URL"),
          apiKey: d = Kl("OPENAI_API_KEY"),
          organization: f = null !== (e = Kl("OPENAI_ORG_ID")) && void 0 !== e
            ? e
            : null,
          project: p = null !== (t = Kl("OPENAI_PROJECT_ID")) && void 0 !== t
            ? t
            : null,
          webhookSecret: D = null !== (n = Kl("OPENAI_WEBHOOK_SECRET")) &&
          void 0 !== n
            ? n
            : null,
        } = s,
        m = Ln(s, ed);
      if (
        (nd.add(this),
        rd.set(this, void 0),
        (this.completions = new Wa(this)),
        (this.chat = new dl(this)),
        (this.embeddings = new ns(this)),
        (this.files = new Ys(this)),
        (this.images = new lc(this)),
        (this.audio = new yl(this)),
        (this.moderations = new sc(this)),
        (this.models = new ac(this)),
        (this.fineTuning = new rc(this)),
        (this.graders = new ic(this)),
        (this.vectorStores = new Jc(this)),
        (this.webhooks = new Zc(this)),
        (this.beta = new Va(this)),
        (this.batches = new Sl(this)),
        (this.uploads = new wc(this)),
        (this.responses = new bc(this)),
        (this.realtime = new fc(this)),
        (this.conversations = new ts(this)),
        (this.evals = new Xs(this)),
        (this.containers = new Ka(this)),
        (this.videos = new Gc(this)),
        void 0 === d)
      )
        throw new Ku(
          "Missing credentials. Please pass an `apiKey`, or set the `OPENAI_API_KEY` environment variable."
        );
      const g = h(
        h({ apiKey: d, organization: f, project: p, webhookSecret: D }, m),
        {},
        { baseURL: c || "https://api.openai.com/v1" }
      );
      if (
        !g.dangerouslyAllowBrowser &&
        "undefined" !== typeof window &&
        "undefined" !== typeof window.document &&
        "undefined" !== typeof navigator
      )
        throw new Ku(
          "It looks like you're running in a browser-like environment.\n\nThis is disabled by default, as it risks exposing your secret API credentials to attackers.\nIf you understand the risks and have appropriate mitigations in place,\nyou can set the `dangerouslyAllowBrowser` option to `true`, e.g.,\n\nnew OpenAI({ apiKey, dangerouslyAllowBrowser: true });\n\nhttps://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety\n"
        );
      (this.baseURL = g.baseURL),
        (this.timeout =
          null !== (u = g.timeout) && void 0 !== u ? u : ud.DEFAULT_TIMEOUT),
        (this.logger = null !== (r = g.logger) && void 0 !== r ? r : console);
      const y = "warn";
      (this.logLevel = y),
        (this.logLevel =
          null !==
            (o =
              null !== (i = no(g.logLevel, "ClientOptions.logLevel", this)) &&
              void 0 !== i
                ? i
                : no(Kl("OPENAI_LOG"), "process.env['OPENAI_LOG']", this)) &&
          void 0 !== o
            ? o
            : y),
        (this.fetchOptions = g.fetchOptions),
        (this.maxRetries = null !== (l = g.maxRetries) && void 0 !== l ? l : 2),
        (this.fetch =
          null !== (a = g.fetch) && void 0 !== a
            ? a
            : (function () {
                if ("undefined" !== typeof fetch) return fetch;
                throw new Error(
                  "`fetch` is not defined as a global; Either pass `fetch` to the client, `new OpenAI({ fetch })` or polyfill the global, `globalThis.fetch = fetch`"
                );
              })()),
        qu(this, rd, Ar, "f"),
        (this._options = g),
        (this.apiKey = "string" === typeof d ? d : "Missing Key"),
        (this.organization = f),
        (this.project = p),
        (this.webhookSecret = D);
    }
    withOptions(e) {
      return new this.constructor(
        h(
          h({}, this._options),
          {},
          {
            baseURL: this.baseURL,
            maxRetries: this.maxRetries,
            timeout: this.timeout,
            logger: this.logger,
            logLevel: this.logLevel,
            fetch: this.fetch,
            fetchOptions: this.fetchOptions,
            apiKey: this.apiKey,
            organization: this.organization,
            project: this.project,
            webhookSecret: this.webhookSecret,
          },
          e
        )
      );
    }
    defaultQuery() {
      return this._options.defaultQuery;
    }
    validateHeaders(e) {
      let { values: t, nulls: n } = e;
    }
    async authHeaders(e) {
      return hl([{ Authorization: "Bearer ".concat(this.apiKey) }]);
    }
    stringifyQuery(e) {
      return Mr(e, { arrayFormat: "brackets" });
    }
    getUserAgent() {
      return "".concat(this.constructor.name, "/JS ").concat(mr);
    }
    defaultIdempotencyKey() {
      return "stainless-node-retry-".concat(Wu());
    }
    makeStatusError(e, t, n, u) {
      return Xu.generate(e, t, n, u);
    }
    async _callApiKey() {
      const e = this._options.apiKey;
      if ("function" !== typeof e) return !1;
      let t;
      try {
        t = await e();
      } catch (n) {
        if (n instanceof Ku) throw n;
        throw new Ku(
          "Failed to get token from 'apiKey' function: ".concat(n.message),
          { cause: n }
        );
      }
      if ("string" !== typeof t || !t)
        throw new Ku(
          "Expected 'apiKey' function argument to return a string but it returned ".concat(
            t
          )
        );
      return (this.apiKey = t), !0;
    }
    buildURL(e, t, n) {
      const u = (!Vu(this, nd, "m", od).call(this) && n) || this.baseURL,
        r = ((e) => cr.test(e))(e)
          ? new URL(e)
          : new URL(
              u + (u.endsWith("/") && e.startsWith("/") ? e.slice(1) : e)
            ),
        o = this.defaultQuery();
      return (
        (function (e) {
          if (!e) return !0;
          for (const t in e) return !1;
          return !0;
        })(o) || (t = h(h({}, o), t)),
        "object" === typeof t &&
          t &&
          !Array.isArray(t) &&
          (r.search = this.stringifyQuery(t)),
        r.toString()
      );
    }
    async prepareOptions(e) {
      await this._callApiKey();
    }
    async prepareRequest(e, t) {
      let { url: n, options: u } = t;
    }
    get(e, t) {
      return this.methodRequest("get", e, t);
    }
    post(e, t) {
      return this.methodRequest("post", e, t);
    }
    patch(e, t) {
      return this.methodRequest("patch", e, t);
    }
    put(e, t) {
      return this.methodRequest("put", e, t);
    }
    delete(e, t) {
      return this.methodRequest("delete", e, t);
    }
    methodRequest(e, t, n) {
      return this.request(
        Promise.resolve(n).then((n) => h({ method: e, path: t }, n))
      );
    }
    request(e) {
      let t =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return new vo(this, this.makeRequest(e, t, void 0));
    }
    async makeRequest(e, t, n) {
      var u, r;
      const o = await e,
        i = null !== (u = o.maxRetries) && void 0 !== u ? u : this.maxRetries;
      null == t && (t = i), await this.prepareOptions(o);
      const {
        req: l,
        url: a,
        timeout: s,
      } = await this.buildRequest(o, { retryCount: i - t });
      await this.prepareRequest(l, { url: a, options: o });
      const c =
          "log_" +
          ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, "0"),
        d = void 0 === n ? "" : ", retryOf: ".concat(n),
        f = Date.now();
      if (
        (lo(this).debug(
          "[".concat(c, "] sending request"),
          ao({
            retryOfRequestLogID: n,
            method: o.method,
            url: a,
            options: o,
            headers: l.headers,
          })
        ),
        null !== (r = o.signal) && void 0 !== r && r.aborted)
      )
        throw new Yu();
      const p = new AbortController(),
        h = await this.fetchWithTimeout(a, l, s, p).catch(Qu),
        D = Date.now();
      if (h instanceof globalThis.Error) {
        var m;
        const e = "retrying, ".concat(t, " attempts remaining");
        if (null !== (m = o.signal) && void 0 !== m && m.aborted)
          throw new Yu();
        const u =
          $u(h) ||
          /timed? ?out/i.test(
            String(h) + ("cause" in h ? String(h.cause) : "")
          );
        if (t)
          return (
            lo(this).info(
              "["
                .concat(c, "] connection ")
                .concat(u ? "timed out" : "failed", " - ")
                .concat(e)
            ),
            lo(this).debug(
              "["
                .concat(c, "] connection ")
                .concat(u ? "timed out" : "failed", " (")
                .concat(e, ")"),
              ao({
                retryOfRequestLogID: n,
                url: a,
                durationMs: D - f,
                message: h.message,
              })
            ),
            this.retryRequest(o, t, null !== n && void 0 !== n ? n : c)
          );
        if (
          (lo(this).info(
            "["
              .concat(c, "] connection ")
              .concat(
                u ? "timed out" : "failed",
                " - error; no more retries left"
              )
          ),
          lo(this).debug(
            "["
              .concat(c, "] connection ")
              .concat(
                u ? "timed out" : "failed",
                " (error; no more retries left)"
              ),
            ao({
              retryOfRequestLogID: n,
              url: a,
              durationMs: D - f,
              message: h.message,
            })
          ),
          u)
        )
          throw new Gu();
        throw new Ju({ cause: h });
      }
      const g = [...h.headers.entries()]
          .filter((e) => {
            let [t] = e;
            return "x-request-id" === t;
          })
          .map((e) => {
            let [t, n] = e;
            return ", " + t + ": " + JSON.stringify(n);
          })
          .join(""),
        y = "["
          .concat(c)
          .concat(d)
          .concat(g, "] ")
          .concat(l.method, " ")
          .concat(a, " ")
          .concat(h.ok ? "succeeded" : "failed", " with status ")
          .concat(h.status, " in ")
          .concat(D - f, "ms");
      if (!h.ok) {
        const e = await this.shouldRetry(h);
        if (t && e) {
          const e = "retrying, ".concat(t, " attempts remaining");
          return (
            await (async function (e) {
              if (null === e || "object" !== typeof e) return;
              var t, n;
              if (e[Symbol.asyncIterator])
                return void (await (null ===
                  (t = (n = e[Symbol.asyncIterator]()).return) || void 0 === t
                  ? void 0
                  : t.call(n)));
              const u = e.getReader(),
                r = u.cancel();
              u.releaseLock(), await r;
            })(h.body),
            lo(this).info("".concat(y, " - ").concat(e)),
            lo(this).debug(
              "[".concat(c, "] response error (").concat(e, ")"),
              ao({
                retryOfRequestLogID: n,
                url: h.url,
                status: h.status,
                headers: h.headers,
                durationMs: D - f,
              })
            ),
            this.retryRequest(
              o,
              t,
              null !== n && void 0 !== n ? n : c,
              h.headers
            )
          );
        }
        const u = e ? "error; no more retries left" : "error; not retryable";
        lo(this).info("".concat(y, " - ").concat(u));
        const r = await h.text().catch((e) => Qu(e).message),
          i = ((e) => {
            try {
              return JSON.parse(e);
            } catch (t) {
              return;
            }
          })(r),
          l = i ? void 0 : r;
        lo(this).debug(
          "[".concat(c, "] response error (").concat(u, ")"),
          ao({
            retryOfRequestLogID: n,
            url: h.url,
            status: h.status,
            headers: h.headers,
            message: l,
            durationMs: Date.now() - f,
          })
        );
        throw this.makeStatusError(h.status, i, l, h.headers);
      }
      return (
        lo(this).info(y),
        lo(this).debug(
          "[".concat(c, "] response start"),
          ao({
            retryOfRequestLogID: n,
            url: h.url,
            status: h.status,
            headers: h.headers,
            durationMs: D - f,
          })
        ),
        {
          response: h,
          options: o,
          controller: p,
          requestLogID: c,
          retryOfRequestLogID: n,
          startTime: f,
        }
      );
    }
    getAPIList(e, t, n) {
      return this.requestAPIList(
        t,
        n && "then" in n
          ? n.then((t) => h({ method: "get", path: e }, t))
          : h({ method: "get", path: e }, n)
      );
    }
    requestAPIList(e, t) {
      const n = this.makeRequest(t, null, void 0);
      return new Co(this, n, e);
    }
    async fetchWithTimeout(e, t, n, u) {
      const r = t || {},
        { signal: o, method: i } = r,
        l = Ln(r, td),
        a = this._makeAbort(u);
      o && o.addEventListener("abort", a, { once: !0 });
      const s = setTimeout(a, n),
        c =
          (globalThis.ReadableStream &&
            l.body instanceof globalThis.ReadableStream) ||
          ("object" === typeof l.body &&
            null !== l.body &&
            Symbol.asyncIterator in l.body),
        d = h(
          h({ signal: u.signal }, c ? { duplex: "half" } : {}),
          {},
          { method: "GET" },
          l
        );
      i && (d.method = i.toUpperCase());
      try {
        return await this.fetch.call(void 0, e, d);
      } finally {
        clearTimeout(s);
      }
    }
    async shouldRetry(e) {
      const t = e.headers.get("x-should-retry");
      return (
        "true" === t ||
        ("false" !== t &&
          (408 === e.status ||
            409 === e.status ||
            429 === e.status ||
            e.status >= 500))
      );
    }
    async retryRequest(e, t, n, u) {
      let r;
      const o = null === u || void 0 === u ? void 0 : u.get("retry-after-ms");
      if (o) {
        const e = parseFloat(o);
        Number.isNaN(e) || (r = e);
      }
      const i = null === u || void 0 === u ? void 0 : u.get("retry-after");
      if (i && !r) {
        const e = parseFloat(i);
        r = Number.isNaN(e) ? Date.parse(i) - Date.now() : 1e3 * e;
      }
      if (!(r && 0 <= r && r < 6e4)) {
        var l;
        const n =
          null !== (l = e.maxRetries) && void 0 !== l ? l : this.maxRetries;
        r = this.calculateDefaultRetryTimeoutMillis(t, n);
      }
      return await Dr(r), this.makeRequest(e, t - 1, n);
    }
    calculateDefaultRetryTimeoutMillis(e, t) {
      const n = t - e;
      return (
        Math.min(0.5 * Math.pow(2, n), 8) * (1 - 0.25 * Math.random()) * 1e3
      );
    }
    async buildRequest(e) {
      var t, n, u;
      let { retryCount: r = 0 } =
        arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const o = h({}, e),
        { method: i, path: l, query: a, defaultBaseURL: s } = o,
        c = this.buildURL(l, a, s);
      "timeout" in o &&
        ((e, t) => {
          if ("number" !== typeof t || !Number.isInteger(t))
            throw new Ku("".concat(e, " must be an integer"));
          if (t < 0) throw new Ku("".concat(e, " must be a positive integer"));
        })("timeout", o.timeout),
        (o.timeout =
          null !== (t = o.timeout) && void 0 !== t ? t : this.timeout);
      const { bodyHeaders: d, body: f } = this.buildBody({ options: o });
      return {
        req: h(
          h(
            h(
              h(
                h(
                  {
                    method: i,
                    headers: await this.buildHeaders({
                      options: e,
                      method: i,
                      bodyHeaders: d,
                      retryCount: r,
                    }),
                  },
                  o.signal && { signal: o.signal }
                ),
                globalThis.ReadableStream &&
                  f instanceof globalThis.ReadableStream && { duplex: "half" }
              ),
              f && { body: f }
            ),
            null !== (n = this.fetchOptions) && void 0 !== n ? n : {}
          ),
          null !== (u = o.fetchOptions) && void 0 !== u ? u : {}
        ),
        url: c,
        timeout: o.timeout,
      };
    }
    async buildHeaders(e) {
      let { options: t, method: n, bodyHeaders: u, retryCount: r } = e,
        o = {};
      this.idempotencyHeader &&
        "get" !== n &&
        (t.idempotencyKey || (t.idempotencyKey = this.defaultIdempotencyKey()),
        (o[this.idempotencyHeader] = t.idempotencyKey));
      const i = hl([
        o,
        h(
          h(
            h(
              {
                Accept: "application/json",
                "User-Agent": this.getUserAgent(),
                "X-Stainless-Retry-Count": String(r),
              },
              t.timeout
                ? { "X-Stainless-Timeout": String(Math.trunc(t.timeout / 1e3)) }
                : {}
            ),
            null !== Fr && void 0 !== Fr ? Fr : (Fr = gr())
          ),
          {},
          {
            "OpenAI-Organization": this.organization,
            "OpenAI-Project": this.project,
          }
        ),
        await this.authHeaders(t),
        this._options.defaultHeaders,
        u,
        t.headers,
      ]);
      return this.validateHeaders(i), i.values;
    }
    _makeAbort(e) {
      return () => e.abort();
    }
    buildBody(e) {
      let {
        options: { body: t, headers: n },
      } = e;
      if (!t) return { bodyHeaders: void 0, body: void 0 };
      const u = hl([n]);
      return ArrayBuffer.isView(t) ||
        t instanceof ArrayBuffer ||
        t instanceof DataView ||
        ("string" === typeof t && u.values.has("content-type")) ||
        (globalThis.Blob && t instanceof globalThis.Blob) ||
        t instanceof FormData ||
        t instanceof URLSearchParams ||
        (globalThis.ReadableStream && t instanceof globalThis.ReadableStream)
        ? { bodyHeaders: void 0, body: t }
        : "object" === typeof t &&
          (Symbol.asyncIterator in t ||
            (Symbol.iterator in t &&
              "next" in t &&
              "function" === typeof t.next))
        ? { bodyHeaders: void 0, body: Er(t) }
        : Vu(this, rd, "f").call(this, { body: t, headers: u });
    }
  }
  (ud = id),
    (rd = new WeakMap()),
    (nd = new WeakSet()),
    (od = function () {
      return "https://api.openai.com/v1" !== this.baseURL;
    }),
    (id.OpenAI = ud),
    (id.DEFAULT_TIMEOUT = 6e5),
    (id.OpenAIError = Ku),
    (id.APIError = Xu),
    (id.APIConnectionError = Ju),
    (id.APIConnectionTimeoutError = Gu),
    (id.APIUserAbortError = Yu),
    (id.NotFoundError = nr),
    (id.ConflictError = ur),
    (id.RateLimitError = or),
    (id.BadRequestError = Zu),
    (id.AuthenticationError = er),
    (id.InternalServerError = ir),
    (id.PermissionDeniedError = tr),
    (id.UnprocessableEntityError = rr),
    (id.InvalidWebhookSignatureError = sr),
    (id.toFile = async function (e, t, n) {
      var u;
      if (
        (wo(),
        ((e) =>
          null != e &&
          "object" === typeof e &&
          "string" === typeof e.name &&
          "number" === typeof e.lastModified &&
          Lo(e))((e = await e)))
      )
        return e instanceof File ? e : ko([await e.arrayBuffer()], e.name);
      if (
        ((e) =>
          null != e &&
          "object" === typeof e &&
          "string" === typeof e.url &&
          "function" === typeof e.blob)(e)
      ) {
        const u = await e.blob();
        return (
          t || (t = new URL(e.url).pathname.split(/[\\/]/).pop()),
          ko(await Ro(u), t, n)
        );
      }
      const r = await Ro(e);
      if ((t || (t = xo(e)), null === (u = n) || void 0 === u || !u.type)) {
        const e = r.find((e) => "object" === typeof e && "type" in e && e.type);
        "string" === typeof e && (n = h(h({}, n), {}, { type: e }));
      }
      return ko(r, t, n);
    }),
    (id.Completions = Wa),
    (id.Chat = dl),
    (id.Embeddings = ns),
    (id.Files = Ys),
    (id.Images = lc),
    (id.Audio = yl),
    (id.Moderations = sc),
    (id.Models = ac),
    (id.FineTuning = rc),
    (id.Graders = ic),
    (id.VectorStores = Jc),
    (id.Webhooks = Zc),
    (id.Beta = Va),
    (id.Batches = Sl),
    (id.Uploads = wc),
    (id.Responses = bc),
    (id.Realtime = fc),
    (id.Conversations = ts),
    (id.Evals = Xs),
    (id.Containers = Ka),
    (id.Videos = Gc);
  new Set([
    "/completions",
    "/chat/completions",
    "/embeddings",
    "/audio/transcriptions",
    "/audio/translations",
    "/audio/speech",
    "/images/generations",
    "/batches",
    "/images/edits",
  ]);
  const ld = new id({
    baseURL: "https://api.deepseek.com",
    apiKey: "sk-d50bdfbc09cb4ed6b96d57f9b2a4ae59",
    dangerouslyAllowBrowser: !0,
  });
  function ad() {
    const [e, t] = s.useState([]),
      [n, u] = s.useState([]);
    const [r, o] = s.useState(2);
    return (0, l.jsxs)("main", {
      children: [
        (0, l.jsx)("button", {
          onClick: () => o((e) => e + 1),
          children: "+1",
        }),
        (0, l.jsx)("p", { children: r }),
        (0, l.jsxs)("form", {
          className: "add-ingredient-form",
          onSubmit: function (e) {
            e.preventDefault();
            const n = new FormData(e.currentTarget).get("ingredient");
            t((e) => [...e, n]);
          },
          children: [
            (0, l.jsx)("input", {
              type: "text",
              placeholder: "\u4f8b\u5982\uff1a\u897f\u7ea2\u67ff",
              "aria-label": "Add ingredient",
              name: "ingredient",
            }),
            (0, l.jsx)("button", { children: "+ \u6dfb\u52a0\u98df\u6750" }),
          ],
        }),
        0 != e.length &&
          (0, l.jsx)(Hu, {
            ingredients: e,
            toggleRecipeShown: async function () {
              const t = await (async function (e) {
                return (
                  await ld.chat.completions.create({
                    messages: [
                      {
                        role: "system",
                        content:
                          "\u4f60\u662f\u4e00\u4e2a\u52a9\u624b\uff0c\u63a5\u6536\u7528\u6237\u63d0\u4f9b\u7684\u98df\u6750\u5217\u8868\uff0c\u5e76\u5efa\u8bae\u4ed6\u4eec\u53ef\u4ee5\u7528\u8fd9\u4e9b\u98df\u6750\u4e2d\u7684\u90e8\u5206\u6216\u5168\u90e8\u5236\u4f5c\u7684\u98df\u8c31\u3002\u4f60\u4e0d\u9700\u8981\u5728\u98df\u8c31\u4e2d\u4f7f\u7528\u4ed6\u4eec\u63d0\u5230\u7684\u6bcf\u4e00\u79cd\u98df\u6750\u3002\u98df\u8c31\u53ef\u4ee5\u5305\u542b\u4ed6\u4eec\u6ca1\u6709\u63d0\u5230\u7684\u989d\u5916\u98df\u6750\uff0c\u4f46\u5c3d\u91cf\u4e0d\u8981\u5305\u542b\u592a\u591a\u989d\u5916\u98df\u6750\u3002\u8bf7\u7528 markdown \u683c\u5f0f\u5316\u4f60\u7684\u56de\u590d\uff0c\u4ee5\u4fbf\u66f4\u5bb9\u6613\u6e32\u67d3\u5230\u7f51\u9875\u4e0a\uff0c\u4ee5\u4e0b\u662f\u7528\u6237\u63d0\u4f9b\u7684\u98df\u6750\u5217\u8868\uff1a" +
                          e,
                      },
                    ],
                    model: "deepseek-chat",
                  })
                ).choices[0].message.content;
              })(e);
              u((e) => [...e, t]);
            },
          }),
        0 !== n.length && (0, l.jsx)(Uu, { recipe: n[0] }),
      ],
    });
  }
  function sd() {
    return (0, l.jsxs)("div", {
      id: "app",
      children: [(0, l.jsx)(a, {}), (0, l.jsx)(ad, {})],
    });
  }
  o.createRoot(document.getElementById("root")).render((0, l.jsx)(sd, {}));
})();
//# sourceMappingURL=main.e34ecea2.js.map
