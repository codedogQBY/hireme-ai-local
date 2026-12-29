var t = {
    9306(t, e, i) {
      var s = i(4901),
        n = i(6823),
        r = TypeError;
      t.exports = function (t) {
        if (s(t)) return t;
        throw new r(n(t) + " is not a function");
      };
    },
    6194(t, e, i) {
      var s = i(2248).has;
      t.exports = function (t) {
        return (s(t), t);
      };
    },
    3506(t, e, i) {
      var s = i(3925),
        n = String,
        r = TypeError;
      t.exports = function (t) {
        if (s(t)) return t;
        throw new r("Can't set " + n(t) + " as a prototype");
      };
    },
    7080(t, e, i) {
      var s = i(4402).has;
      t.exports = function (t) {
        return (s(t), t);
      };
    },
    3463(t) {
      var e = TypeError;
      t.exports = function (t) {
        if ("string" == typeof t) return t;
        throw new e("Argument is not a string");
      };
    },
    4328(t, e, i) {
      var s = i(4995),
        n = new s.WeakMap(),
        r = s.set,
        a = s.remove;
      t.exports = function (t) {
        return (r(n, t, 1), a(n, t), t);
      };
    },
    6557(t, e, i) {
      var s = i(4995).has;
      t.exports = function (t) {
        return (s(t), t);
      };
    },
    679(t, e, i) {
      var s = i(1625),
        n = TypeError;
      t.exports = function (t, e) {
        if (s(e, t)) return t;
        throw new n("Incorrect invocation");
      };
    },
    3972(t, e, i) {
      var s = i(34),
        n = String,
        r = TypeError;
      t.exports = function (t) {
        if (void 0 === t || s(t)) return t;
        throw new r(n(t) + " is not an object or undefined");
      };
    },
    8551(t, e, i) {
      var s = i(34),
        n = String,
        r = TypeError;
      t.exports = function (t) {
        if (s(t)) return t;
        throw new r(n(t) + " is not an object");
      };
    },
    4154(t, e, i) {
      var s = i(6955),
        n = TypeError;
      t.exports = function (t) {
        if ("Uint8Array" === s(t)) return t;
        throw new n("Argument is not an Uint8Array");
      };
    },
    7811(t) {
      t.exports =
        "undefined" != typeof ArrayBuffer && "undefined" != typeof DataView;
    },
    7394(t, e, i) {
      var s = i(4576),
        n = i(6706),
        r = i(2195),
        a = s.ArrayBuffer,
        o = s.TypeError;
      t.exports =
        (a && n(a.prototype, "byteLength", "get")) ||
        function (t) {
          if ("ArrayBuffer" !== r(t)) throw new o("ArrayBuffer expected");
          return t.byteLength;
        };
    },
    3238(t, e, i) {
      var s = i(4576),
        n = i(7811),
        r = i(7394),
        a = s.DataView;
      t.exports = function (t) {
        if (!n || 0 !== r(t)) return !1;
        try {
          return (new a(t), !1);
        } catch (e) {
          return !0;
        }
      };
    },
    5169(t, e, i) {
      var s = i(3238),
        n = TypeError;
      t.exports = function (t) {
        if (s(t)) throw new n("ArrayBuffer is detached");
        return t;
      };
    },
    5636(t, e, i) {
      var s = i(4576),
        n = i(9504),
        r = i(6706),
        a = i(7696),
        o = i(5169),
        l = i(7394),
        h = i(4483),
        c = i(1548),
        d = s.structuredClone,
        u = s.ArrayBuffer,
        p = s.DataView,
        g = Math.min,
        m = u.prototype,
        f = p.prototype,
        b = n(m.slice),
        v = r(m, "resizable", "get"),
        y = r(m, "maxByteLength", "get"),
        w = n(f.getInt8),
        A = n(f.setInt8);
      t.exports =
        (c || h) &&
        function (t, e, i) {
          var s,
            n = l(t),
            r = void 0 === e ? n : a(e),
            m = !v || !v(t);
          if ((o(t), c && ((t = d(t, { transfer: [t] })), n === r && (i || m))))
            return t;
          if (n >= r && (!i || m)) s = b(t, 0, r);
          else {
            var f = i && !m && y ? { maxByteLength: y(t) } : void 0;
            s = new u(r, f);
            for (var x = new p(t), S = new p(s), E = g(r, n), C = 0; C < E; C++)
              A(S, C, w(x, C));
          }
          return (c || h(t), s);
        };
    },
    4644(t, e, i) {
      var s,
        n,
        r,
        a = i(7811),
        o = i(3724),
        l = i(4576),
        h = i(4901),
        c = i(34),
        d = i(9297),
        u = i(6955),
        p = i(6823),
        g = i(6699),
        m = i(6840),
        f = i(2106),
        b = i(1625),
        v = i(2787),
        y = i(2967),
        w = i(8227),
        A = i(3392),
        x = i(1181),
        S = x.enforce,
        E = x.get,
        C = l.Int8Array,
        _ = C && C.prototype,
        T = l.Uint8ClampedArray,
        M = T && T.prototype,
        D = C && v(C),
        P = _ && v(_),
        k = Object.prototype,
        I = l.TypeError,
        R = w("toStringTag"),
        B = A("TYPED_ARRAY_TAG"),
        F = "TypedArrayConstructor",
        L = a && !!y && "Opera" !== u(l.opera),
        O = !1,
        N = {
          Int8Array: 1,
          Uint8Array: 1,
          Uint8ClampedArray: 1,
          Int16Array: 2,
          Uint16Array: 2,
          Int32Array: 4,
          Uint32Array: 4,
          Float32Array: 4,
          Float64Array: 8,
        },
        U = { BigInt64Array: 8, BigUint64Array: 8 },
        z = function (t) {
          var e = v(t);
          if (c(e)) {
            var i = E(e);
            return i && d(i, F) ? i[F] : z(e);
          }
        },
        H = function (t) {
          if (!c(t)) return !1;
          var e = u(t);
          return d(N, e) || d(U, e);
        };
      for (s in N) (r = (n = l[s]) && n.prototype) ? (S(r)[F] = n) : (L = !1);
      for (s in U) (r = (n = l[s]) && n.prototype) && (S(r)[F] = n);
      if (
        (!L || !h(D) || D === Function.prototype) &&
        ((D = function () {
          throw new I("Incorrect invocation");
        }),
        L)
      )
        for (s in N) l[s] && y(l[s], D);
      if ((!L || !P || P === k) && ((P = D.prototype), L))
        for (s in N) l[s] && y(l[s].prototype, P);
      if ((L && v(M) !== P && y(M, P), o && !d(P, R)))
        for (s in ((O = !0),
        f(P, R, {
          configurable: !0,
          get: function () {
            return c(this) ? this[B] : void 0;
          },
        }),
        N))
          l[s] && g(l[s], B, s);
      t.exports = {
        NATIVE_ARRAY_BUFFER_VIEWS: L,
        TYPED_ARRAY_TAG: O && B,
        aTypedArray: function (t) {
          if (H(t)) return t;
          throw new I("Target is not a typed array");
        },
        aTypedArrayConstructor: function (t) {
          if (h(t) && (!y || b(D, t))) return t;
          throw new I(p(t) + " is not a typed array constructor");
        },
        exportTypedArrayMethod: function (t, e, i, s) {
          if (o) {
            if (i)
              for (var n in N) {
                var r = l[n];
                if (r && d(r.prototype, t))
                  try {
                    delete r.prototype[t];
                  } catch (a) {
                    try {
                      r.prototype[t] = e;
                    } catch (h) {}
                  }
              }
            (P[t] && !i) || m(P, t, i ? e : (L && _[t]) || e, s);
          }
        },
        exportTypedArrayStaticMethod: function (t, e, i) {
          var s, n;
          if (o) {
            if (y) {
              if (i)
                for (s in N)
                  if ((n = l[s]) && d(n, t))
                    try {
                      delete n[t];
                    } catch (r) {}
              if (D[t] && !i) return;
              try {
                return m(D, t, i ? e : (L && D[t]) || e);
              } catch (r) {}
            }
            for (s in N) !(n = l[s]) || (n[t] && !i) || m(n, t, e);
          }
        },
        getTypedArrayConstructor: z,
        isView: function (t) {
          if (!c(t)) return !1;
          var e = u(t);
          return "DataView" === e || d(N, e) || d(U, e);
        },
        isTypedArray: H,
        TypedArray: D,
        TypedArrayPrototype: P,
      };
    },
    5370(t, e, i) {
      var s = i(6198);
      t.exports = function (t, e, i) {
        for (
          var n = 0, r = arguments.length > 2 ? i : s(e), a = new t(r);
          r > n;
        )
          a[n] = e[n++];
        return a;
      };
    },
    9617(t, e, i) {
      var s = i(5397),
        n = i(5610),
        r = i(6198),
        a = function (t) {
          return function (e, i, a) {
            var o = s(e),
              l = r(o);
            if (0 === l) return !t && -1;
            var h,
              c = n(a, l);
            if (t && i != i) {
              for (; l > c; ) if ((h = o[c++]) != h) return !0;
            } else
              for (; l > c; c++)
                if ((t || c in o) && o[c] === i) return t || c || 0;
            return !t && -1;
          };
        };
      t.exports = { includes: a(!0), indexOf: a(!1) };
    },
    4527(t, e, i) {
      var s = i(3724),
        n = i(4376),
        r = TypeError,
        a = Object.getOwnPropertyDescriptor,
        o =
          s &&
          !(function () {
            if (void 0 !== this) return !0;
            try {
              Object.defineProperty([], "length", { writable: !1 }).length = 1;
            } catch (t) {
              return t instanceof TypeError;
            }
          })();
      t.exports = o
        ? function (t, e) {
            if (n(t) && !a(t, "length").writable)
              throw new r("Cannot set read only .length");
            return (t.length = e);
          }
        : function (t, e) {
            return (t.length = e);
          };
    },
    7680(t, e, i) {
      var s = i(9504);
      t.exports = s([].slice);
    },
    2804(t) {
      var e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
        i = e + "+/",
        s = e + "-_",
        n = function (t) {
          for (var e = {}, i = 0; i < 64; i++) e[t.charAt(i)] = i;
          return e;
        };
      t.exports = { i2c: i, c2i: n(i), i2cUrl: s, c2iUrl: n(s) };
    },
    6319(t, e, i) {
      var s = i(8551),
        n = i(9539);
      t.exports = function (t, e, i, r) {
        try {
          return r ? e(s(i)[0], i[1]) : e(i);
        } catch (a) {
          n(t, "throw", a);
        }
      };
    },
    2195(t, e, i) {
      var s = i(9504),
        n = s({}.toString),
        r = s("".slice);
      t.exports = function (t) {
        return r(n(t), 8, -1);
      };
    },
    6955(t, e, i) {
      var s = i(2140),
        n = i(4901),
        r = i(2195),
        a = i(8227)("toStringTag"),
        o = Object,
        l =
          "Arguments" ===
          r(
            (function () {
              return arguments;
            })(),
          );
      t.exports = s
        ? r
        : function (t) {
            var e, i, s;
            return void 0 === t
              ? "Undefined"
              : null === t
                ? "Null"
                : "string" ==
                    typeof (i = (function (t, e) {
                      try {
                        return t[e];
                      } catch (i) {}
                    })((e = o(t)), a))
                  ? i
                  : l
                    ? r(e)
                    : "Object" === (s = r(e)) && n(e.callee)
                      ? "Arguments"
                      : s;
          };
    },
    7740(t, e, i) {
      var s = i(9297),
        n = i(5031),
        r = i(7347),
        a = i(4913);
      t.exports = function (t, e, i) {
        for (var o = n(e), l = a.f, h = r.f, c = 0; c < o.length; c++) {
          var d = o[c];
          s(t, d) || (i && s(i, d)) || l(t, d, h(e, d));
        }
      };
    },
    2211(t, e, i) {
      var s = i(9039);
      t.exports = !s(function () {
        function t() {}
        return (
          (t.prototype.constructor = null),
          Object.getPrototypeOf(new t()) !== t.prototype
        );
      });
    },
    2529(t) {
      t.exports = function (t, e) {
        return { value: t, done: e };
      };
    },
    6699(t, e, i) {
      var s = i(3724),
        n = i(4913),
        r = i(6980);
      t.exports = s
        ? function (t, e, i) {
            return n.f(t, e, r(1, i));
          }
        : function (t, e, i) {
            return ((t[e] = i), t);
          };
    },
    6980(t) {
      t.exports = function (t, e) {
        return {
          enumerable: !(1 & t),
          configurable: !(2 & t),
          writable: !(4 & t),
          value: e,
        };
      };
    },
    4659(t, e, i) {
      var s = i(3724),
        n = i(4913),
        r = i(6980);
      t.exports = function (t, e, i) {
        s ? n.f(t, e, r(0, i)) : (t[e] = i);
      };
    },
    2106(t, e, i) {
      var s = i(283),
        n = i(4913);
      t.exports = function (t, e, i) {
        return (
          i.get && s(i.get, e, { getter: !0 }),
          i.set && s(i.set, e, { setter: !0 }),
          n.f(t, e, i)
        );
      };
    },
    6840(t, e, i) {
      var s = i(4901),
        n = i(4913),
        r = i(283),
        a = i(9433);
      t.exports = function (t, e, i, o) {
        o || (o = {});
        var l = o.enumerable,
          h = void 0 !== o.name ? o.name : e;
        if ((s(i) && r(i, h, o), o.global)) l ? (t[e] = i) : a(e, i);
        else {
          try {
            o.unsafe ? t[e] && (l = !0) : delete t[e];
          } catch (c) {}
          l
            ? (t[e] = i)
            : n.f(t, e, {
                value: i,
                enumerable: !1,
                configurable: !o.nonConfigurable,
                writable: !o.nonWritable,
              });
        }
        return t;
      };
    },
    6279(t, e, i) {
      var s = i(6840);
      t.exports = function (t, e, i) {
        for (var n in e) s(t, n, e[n], i);
        return t;
      };
    },
    9433(t, e, i) {
      var s = i(4576),
        n = Object.defineProperty;
      t.exports = function (t, e) {
        try {
          n(s, t, { value: e, configurable: !0, writable: !0 });
        } catch (i) {
          s[t] = e;
        }
        return e;
      };
    },
    3724(t, e, i) {
      var s = i(9039);
      t.exports = !s(function () {
        return (
          7 !==
          Object.defineProperty({}, 1, {
            get: function () {
              return 7;
            },
          })[1]
        );
      });
    },
    4483(t, e, i) {
      var s,
        n,
        r,
        a,
        o = i(4576),
        l = i(9429),
        h = i(1548),
        c = o.structuredClone,
        d = o.ArrayBuffer,
        u = o.MessageChannel,
        p = !1;
      if (h)
        p = function (t) {
          c(t, { transfer: [t] });
        };
      else if (d)
        try {
          (u || ((s = l("worker_threads")) && (u = s.MessageChannel)),
            u &&
              ((n = new u()),
              (r = new d(2)),
              (a = function (t) {
                n.port1.postMessage(null, [t]);
              }),
              2 === r.byteLength && (a(r), 0 === r.byteLength && (p = a))));
        } catch (g) {}
      t.exports = p;
    },
    4055(t, e, i) {
      var s = i(4576),
        n = i(34),
        r = s.document,
        a = n(r) && n(r.createElement);
      t.exports = function (t) {
        return a ? r.createElement(t) : {};
      };
    },
    6837(t) {
      var e = TypeError;
      t.exports = function (t) {
        if (t > 9007199254740991) throw e("Maximum allowed index exceeded");
        return t;
      };
    },
    5002(t) {
      t.exports = {
        IndexSizeError: { s: "INDEX_SIZE_ERR", c: 1, m: 1 },
        DOMStringSizeError: { s: "DOMSTRING_SIZE_ERR", c: 2, m: 0 },
        HierarchyRequestError: { s: "HIERARCHY_REQUEST_ERR", c: 3, m: 1 },
        WrongDocumentError: { s: "WRONG_DOCUMENT_ERR", c: 4, m: 1 },
        InvalidCharacterError: { s: "INVALID_CHARACTER_ERR", c: 5, m: 1 },
        NoDataAllowedError: { s: "NO_DATA_ALLOWED_ERR", c: 6, m: 0 },
        NoModificationAllowedError: {
          s: "NO_MODIFICATION_ALLOWED_ERR",
          c: 7,
          m: 1,
        },
        NotFoundError: { s: "NOT_FOUND_ERR", c: 8, m: 1 },
        NotSupportedError: { s: "NOT_SUPPORTED_ERR", c: 9, m: 1 },
        InUseAttributeError: { s: "INUSE_ATTRIBUTE_ERR", c: 10, m: 1 },
        InvalidStateError: { s: "INVALID_STATE_ERR", c: 11, m: 1 },
        SyntaxError: { s: "SYNTAX_ERR", c: 12, m: 1 },
        InvalidModificationError: {
          s: "INVALID_MODIFICATION_ERR",
          c: 13,
          m: 1,
        },
        NamespaceError: { s: "NAMESPACE_ERR", c: 14, m: 1 },
        InvalidAccessError: { s: "INVALID_ACCESS_ERR", c: 15, m: 1 },
        ValidationError: { s: "VALIDATION_ERR", c: 16, m: 0 },
        TypeMismatchError: { s: "TYPE_MISMATCH_ERR", c: 17, m: 1 },
        SecurityError: { s: "SECURITY_ERR", c: 18, m: 1 },
        NetworkError: { s: "NETWORK_ERR", c: 19, m: 1 },
        AbortError: { s: "ABORT_ERR", c: 20, m: 1 },
        URLMismatchError: { s: "URL_MISMATCH_ERR", c: 21, m: 1 },
        QuotaExceededError: { s: "QUOTA_EXCEEDED_ERR", c: 22, m: 1 },
        TimeoutError: { s: "TIMEOUT_ERR", c: 23, m: 1 },
        InvalidNodeTypeError: { s: "INVALID_NODE_TYPE_ERR", c: 24, m: 1 },
        DataCloneError: { s: "DATA_CLONE_ERR", c: 25, m: 1 },
      };
    },
    8727(t) {
      t.exports = [
        "constructor",
        "hasOwnProperty",
        "isPrototypeOf",
        "propertyIsEnumerable",
        "toLocaleString",
        "toString",
        "valueOf",
      ];
    },
    6193(t, e, i) {
      var s = i(4215);
      t.exports = "NODE" === s;
    },
    2839(t, e, i) {
      var s = i(4576).navigator,
        n = s && s.userAgent;
      t.exports = n ? String(n) : "";
    },
    9519(t, e, i) {
      var s,
        n,
        r = i(4576),
        a = i(2839),
        o = r.process,
        l = r.Deno,
        h = (o && o.versions) || (l && l.version),
        c = h && h.v8;
      (c && (n = (s = c.split("."))[0] > 0 && s[0] < 4 ? 1 : +(s[0] + s[1])),
        !n &&
          a &&
          (!(s = a.match(/Edge\/(\d+)/)) || s[1] >= 74) &&
          (s = a.match(/Chrome\/(\d+)/)) &&
          (n = +s[1]),
        (t.exports = n));
    },
    4215(t, e, i) {
      var s = i(4576),
        n = i(2839),
        r = i(2195),
        a = function (t) {
          return n.slice(0, t.length) === t;
        };
      t.exports = a("Bun/")
        ? "BUN"
        : a("Cloudflare-Workers")
          ? "CLOUDFLARE"
          : a("Deno/")
            ? "DENO"
            : a("Node.js/")
              ? "NODE"
              : s.Bun && "string" == typeof Bun.version
                ? "BUN"
                : s.Deno && "object" == typeof Deno.version
                  ? "DENO"
                  : "process" === r(s.process)
                    ? "NODE"
                    : s.window && s.document
                      ? "BROWSER"
                      : "REST";
    },
    8574(t, e, i) {
      var s = i(9504),
        n = Error,
        r = s("".replace),
        a = String(new n("zxcasd").stack),
        o = /\n\s*at [^:]*:[^\n]*/,
        l = o.test(a);
      t.exports = function (t, e) {
        if (l && "string" == typeof t && !n.prepareStackTrace)
          for (; e--; ) t = r(t, o, "");
        return t;
      };
    },
    6518(t, e, i) {
      var s = i(4576),
        n = i(7347).f,
        r = i(6699),
        a = i(6840),
        o = i(9433),
        l = i(7740),
        h = i(2796);
      t.exports = function (t, e) {
        var i,
          c,
          d,
          u,
          p,
          g = t.target,
          m = t.global,
          f = t.stat;
        if ((i = m ? s : f ? s[g] || o(g, {}) : s[g] && s[g].prototype))
          for (c in e) {
            if (
              ((u = e[c]),
              (d = t.dontCallGetSet ? (p = n(i, c)) && p.value : i[c]),
              !h(m ? c : g + (f ? "." : "#") + c, t.forced) && void 0 !== d)
            ) {
              if (typeof u == typeof d) continue;
              l(u, d);
            }
            ((t.sham || (d && d.sham)) && r(u, "sham", !0), a(i, c, u, t));
          }
      };
    },
    9039(t) {
      t.exports = function (t) {
        try {
          return !!t();
        } catch (e) {
          return !0;
        }
      };
    },
    8745(t, e, i) {
      var s = i(616),
        n = Function.prototype,
        r = n.apply,
        a = n.call;
      t.exports =
        ("object" == typeof Reflect && Reflect.apply) ||
        (s
          ? a.bind(r)
          : function () {
              return a.apply(r, arguments);
            });
    },
    6080(t, e, i) {
      var s = i(7476),
        n = i(9306),
        r = i(616),
        a = s(s.bind);
      t.exports = function (t, e) {
        return (
          n(t),
          void 0 === e
            ? t
            : r
              ? a(t, e)
              : function () {
                  return t.apply(e, arguments);
                }
        );
      };
    },
    616(t, e, i) {
      var s = i(9039);
      t.exports = !s(function () {
        var t = function () {}.bind();
        return "function" != typeof t || t.hasOwnProperty("prototype");
      });
    },
    9565(t, e, i) {
      var s = i(616),
        n = Function.prototype.call;
      t.exports = s
        ? n.bind(n)
        : function () {
            return n.apply(n, arguments);
          };
    },
    350(t, e, i) {
      var s = i(3724),
        n = i(9297),
        r = Function.prototype,
        a = s && Object.getOwnPropertyDescriptor,
        o = n(r, "name"),
        l = o && "something" === function () {}.name,
        h = o && (!s || (s && a(r, "name").configurable));
      t.exports = { EXISTS: o, PROPER: l, CONFIGURABLE: h };
    },
    6706(t, e, i) {
      var s = i(9504),
        n = i(9306);
      t.exports = function (t, e, i) {
        try {
          return s(n(Object.getOwnPropertyDescriptor(t, e)[i]));
        } catch (r) {}
      };
    },
    7476(t, e, i) {
      var s = i(2195),
        n = i(9504);
      t.exports = function (t) {
        if ("Function" === s(t)) return n(t);
      };
    },
    9504(t, e, i) {
      var s = i(616),
        n = Function.prototype,
        r = n.call,
        a = s && n.bind.bind(r, r);
      t.exports = s
        ? a
        : function (t) {
            return function () {
              return r.apply(t, arguments);
            };
          };
    },
    944(t) {
      var e = TypeError;
      t.exports = function (t) {
        var i = t && t.alphabet;
        if (void 0 === i || "base64" === i || "base64url" === i)
          return i || "base64";
        throw new e("Incorrect `alphabet` option");
      };
    },
    9429(t, e, i) {
      var s = i(4576),
        n = i(6193);
      t.exports = function (t) {
        if (n) {
          try {
            return s.process.getBuiltinModule(t);
          } catch (e) {}
          try {
            return Function('return require("' + t + '")')();
          } catch (e) {}
        }
      };
    },
    7751(t, e, i) {
      var s = i(4576),
        n = i(4901);
      t.exports = function (t, e) {
        return arguments.length < 2
          ? ((i = s[t]), n(i) ? i : void 0)
          : s[t] && s[t][e];
        var i;
      };
    },
    1767(t) {
      t.exports = function (t) {
        return { iterator: t, next: t.next, done: !1 };
      };
    },
    8646(t, e, i) {
      var s = i(9565),
        n = i(8551),
        r = i(1767),
        a = i(851);
      t.exports = function (t, e) {
        (e && "string" == typeof t) || n(t);
        var i = a(t);
        return r(n(void 0 !== i ? s(i, t) : t));
      };
    },
    851(t, e, i) {
      var s = i(6955),
        n = i(5966),
        r = i(4117),
        a = i(6269),
        o = i(8227)("iterator");
      t.exports = function (t) {
        if (!r(t)) return n(t, o) || n(t, "@@iterator") || a[s(t)];
      };
    },
    81(t, e, i) {
      var s = i(9565),
        n = i(9306),
        r = i(8551),
        a = i(6823),
        o = i(851),
        l = TypeError;
      t.exports = function (t, e) {
        var i = arguments.length < 2 ? o(t) : e;
        if (n(i)) return r(s(i, t));
        throw new l(a(t) + " is not iterable");
      };
    },
    5966(t, e, i) {
      var s = i(9306),
        n = i(4117);
      t.exports = function (t, e) {
        var i = t[e];
        return n(i) ? void 0 : s(i);
      };
    },
    3789(t, e, i) {
      var s = i(9306),
        n = i(8551),
        r = i(9565),
        a = i(1291),
        o = i(1767),
        l = "Invalid size",
        h = RangeError,
        c = TypeError,
        d = Math.max,
        u = function (t, e) {
          ((this.set = t),
            (this.size = d(e, 0)),
            (this.has = s(t.has)),
            (this.keys = s(t.keys)));
        };
      ((u.prototype = {
        getIterator: function () {
          return o(n(r(this.keys, this.set)));
        },
        includes: function (t) {
          return r(this.has, this.set, t);
        },
      }),
        (t.exports = function (t) {
          n(t);
          var e = +t.size;
          if (e != e) throw new c(l);
          var i = a(e);
          if (i < 0) throw new h(l);
          return new u(t, i);
        }));
    },
    4576(t) {
      var e = function (t) {
        return t && t.Math === Math && t;
      };
      t.exports =
        e("object" == typeof globalThis && globalThis) ||
        e("object" == typeof window && window) ||
        e("object" == typeof self && self) ||
        e("object" == typeof global && global) ||
        e("object" == typeof this && this) ||
        (function () {
          return this;
        })() ||
        Function("return this")();
    },
    9297(t, e, i) {
      var s = i(9504),
        n = i(8981),
        r = s({}.hasOwnProperty);
      t.exports =
        Object.hasOwn ||
        function (t, e) {
          return r(n(t), e);
        };
    },
    421(t) {
      t.exports = {};
    },
    397(t, e, i) {
      var s = i(7751);
      t.exports = s("document", "documentElement");
    },
    5917(t, e, i) {
      var s = i(3724),
        n = i(9039),
        r = i(4055);
      t.exports =
        !s &&
        !n(function () {
          return (
            7 !==
            Object.defineProperty(r("div"), "a", {
              get: function () {
                return 7;
              },
            }).a
          );
        });
    },
    7055(t, e, i) {
      var s = i(9504),
        n = i(9039),
        r = i(2195),
        a = Object,
        o = s("".split);
      t.exports = n(function () {
        return !a("z").propertyIsEnumerable(0);
      })
        ? function (t) {
            return "String" === r(t) ? o(t, "") : a(t);
          }
        : a;
    },
    3167(t, e, i) {
      var s = i(4901),
        n = i(34),
        r = i(2967);
      t.exports = function (t, e, i) {
        var a, o;
        return (
          r &&
            s((a = e.constructor)) &&
            a !== i &&
            n((o = a.prototype)) &&
            o !== i.prototype &&
            r(t, o),
          t
        );
      };
    },
    3706(t, e, i) {
      var s = i(9504),
        n = i(4901),
        r = i(7629),
        a = s(Function.toString);
      (n(r.inspectSource) ||
        (r.inspectSource = function (t) {
          return a(t);
        }),
        (t.exports = r.inspectSource));
    },
    1181(t, e, i) {
      var s,
        n,
        r,
        a = i(8622),
        o = i(4576),
        l = i(34),
        h = i(6699),
        c = i(9297),
        d = i(7629),
        u = i(6119),
        p = i(421),
        g = "Object already initialized",
        m = o.TypeError,
        f = o.WeakMap;
      if (a || d.state) {
        var b = d.state || (d.state = new f());
        ((b.get = b.get),
          (b.has = b.has),
          (b.set = b.set),
          (s = function (t, e) {
            if (b.has(t)) throw new m(g);
            return ((e.facade = t), b.set(t, e), e);
          }),
          (n = function (t) {
            return b.get(t) || {};
          }),
          (r = function (t) {
            return b.has(t);
          }));
      } else {
        var v = u("state");
        ((p[v] = !0),
          (s = function (t, e) {
            if (c(t, v)) throw new m(g);
            return ((e.facade = t), h(t, v, e), e);
          }),
          (n = function (t) {
            return c(t, v) ? t[v] : {};
          }),
          (r = function (t) {
            return c(t, v);
          }));
      }
      t.exports = {
        set: s,
        get: n,
        has: r,
        enforce: function (t) {
          return r(t) ? n(t) : s(t, {});
        },
        getterFor: function (t) {
          return function (e) {
            var i;
            if (!l(e) || (i = n(e)).type !== t)
              throw new m("Incompatible receiver, " + t + " required");
            return i;
          };
        },
      };
    },
    4209(t, e, i) {
      var s = i(8227),
        n = i(6269),
        r = s("iterator"),
        a = Array.prototype;
      t.exports = function (t) {
        return void 0 !== t && (n.Array === t || a[r] === t);
      };
    },
    4376(t, e, i) {
      var s = i(2195);
      t.exports =
        Array.isArray ||
        function (t) {
          return "Array" === s(t);
        };
    },
    1108(t, e, i) {
      var s = i(6955);
      t.exports = function (t) {
        var e = s(t);
        return "BigInt64Array" === e || "BigUint64Array" === e;
      };
    },
    4901(t) {
      var e = "object" == typeof document && document.all;
      t.exports =
        void 0 === e && void 0 !== e
          ? function (t) {
              return "function" == typeof t || t === e;
            }
          : function (t) {
              return "function" == typeof t;
            };
    },
    2796(t, e, i) {
      var s = i(9039),
        n = i(4901),
        r = /#|\.prototype\./,
        a = function (t, e) {
          var i = l[o(t)];
          return i === c || (i !== h && (n(e) ? s(e) : !!e));
        },
        o = (a.normalize = function (t) {
          return String(t).replace(r, ".").toLowerCase();
        }),
        l = (a.data = {}),
        h = (a.NATIVE = "N"),
        c = (a.POLYFILL = "P");
      t.exports = a;
    },
    4117(t) {
      t.exports = function (t) {
        return null == t;
      };
    },
    34(t, e, i) {
      var s = i(4901);
      t.exports = function (t) {
        return "object" == typeof t ? null !== t : s(t);
      };
    },
    3925(t, e, i) {
      var s = i(34);
      t.exports = function (t) {
        return s(t) || null === t;
      };
    },
    6395(t) {
      t.exports = !1;
    },
    5810(t, e, i) {
      var s = i(34),
        n = i(1181).get;
      t.exports = function (t) {
        if (!s(t)) return !1;
        var e = n(t);
        return !!e && "RawJSON" === e.type;
      };
    },
    757(t, e, i) {
      var s = i(7751),
        n = i(4901),
        r = i(1625),
        a = i(7040),
        o = Object;
      t.exports = a
        ? function (t) {
            return "symbol" == typeof t;
          }
        : function (t) {
            var e = s("Symbol");
            return n(e) && r(e.prototype, o(t));
          };
    },
    507(t, e, i) {
      var s = i(9565);
      t.exports = function (t, e, i) {
        for (
          var n, r, a = i ? t : t.iterator, o = t.next;
          !(n = s(o, a)).done;
        )
          if (void 0 !== (r = e(n.value))) return r;
      };
    },
    2652(t, e, i) {
      var s = i(6080),
        n = i(9565),
        r = i(8551),
        a = i(6823),
        o = i(4209),
        l = i(6198),
        h = i(1625),
        c = i(81),
        d = i(851),
        u = i(9539),
        p = TypeError,
        g = function (t, e) {
          ((this.stopped = t), (this.result = e));
        },
        m = g.prototype;
      t.exports = function (t, e, i) {
        var f,
          b,
          v,
          y,
          w,
          A,
          x,
          S = i && i.that,
          E = !(!i || !i.AS_ENTRIES),
          C = !(!i || !i.IS_RECORD),
          _ = !(!i || !i.IS_ITERATOR),
          T = !(!i || !i.INTERRUPTED),
          M = s(e, S),
          D = function (t) {
            return (f && u(f, "normal"), new g(!0, t));
          },
          P = function (t) {
            return E
              ? (r(t), T ? M(t[0], t[1], D) : M(t[0], t[1]))
              : T
                ? M(t, D)
                : M(t);
          };
        if (C) f = t.iterator;
        else if (_) f = t;
        else {
          if (!(b = d(t))) throw new p(a(t) + " is not iterable");
          if (o(b)) {
            for (v = 0, y = l(t); y > v; v++)
              if ((w = P(t[v])) && h(m, w)) return w;
            return new g(!1);
          }
          f = c(t, b);
        }
        for (A = C ? t.next : f.next; !(x = n(A, f)).done; ) {
          try {
            w = P(x.value);
          } catch (k) {
            u(f, "throw", k);
          }
          if ("object" == typeof w && w && h(m, w)) return w;
        }
        return new g(!1);
      };
    },
    1385(t, e, i) {
      var s = i(9539);
      t.exports = function (t, e, i) {
        for (var n = t.length - 1; n >= 0; n--)
          if (void 0 !== t[n])
            try {
              i = s(t[n].iterator, e, i);
            } catch (r) {
              ((e = "throw"), (i = r));
            }
        if ("throw" === e) throw i;
        return i;
      };
    },
    9539(t, e, i) {
      var s = i(9565),
        n = i(8551),
        r = i(5966);
      t.exports = function (t, e, i) {
        var a, o;
        n(t);
        try {
          if (!(a = r(t, "return"))) {
            if ("throw" === e) throw i;
            return i;
          }
          a = s(a, t);
        } catch (l) {
          ((o = !0), (a = l));
        }
        if ("throw" === e) throw i;
        if (o) throw a;
        return (n(a), i);
      };
    },
    9462(t, e, i) {
      var s = i(9565),
        n = i(2360),
        r = i(6699),
        a = i(6279),
        o = i(8227),
        l = i(1181),
        h = i(5966),
        c = i(7657).IteratorPrototype,
        d = i(2529),
        u = i(9539),
        p = i(1385),
        g = o("toStringTag"),
        m = "IteratorHelper",
        f = "WrapForValidIterator",
        b = "normal",
        v = "throw",
        y = l.set,
        w = function (t) {
          var e = l.getterFor(t ? f : m);
          return a(n(c), {
            next: function () {
              var i = e(this);
              if (t) return i.nextHandler();
              if (i.done) return d(void 0, !0);
              try {
                var s = i.nextHandler();
                return i.returnHandlerResult ? s : d(s, i.done);
              } catch (n) {
                throw ((i.done = !0), n);
              }
            },
            return: function () {
              var i = e(this),
                n = i.iterator;
              if (((i.done = !0), t)) {
                var r = h(n, "return");
                return r ? s(r, n) : d(void 0, !0);
              }
              if (i.inner)
                try {
                  u(i.inner.iterator, b);
                } catch (a) {
                  return u(n, v, a);
                }
              if (i.openIters)
                try {
                  p(i.openIters, b);
                } catch (a) {
                  return u(n, v, a);
                }
              return (n && u(n, b), d(void 0, !0));
            },
          });
        },
        A = w(!0),
        x = w(!1);
      (r(x, g, "Iterator Helper"),
        (t.exports = function (t, e, i) {
          var s = function (s, n) {
            (n ? ((n.iterator = s.iterator), (n.next = s.next)) : (n = s),
              (n.type = e ? f : m),
              (n.returnHandlerResult = !!i),
              (n.nextHandler = t),
              (n.counter = 0),
              (n.done = !1),
              y(this, n));
          };
          return ((s.prototype = e ? A : x), s);
        }));
    },
    684(t) {
      t.exports = function (t, e) {
        var i = "function" == typeof Iterator && Iterator.prototype[t];
        if (i)
          try {
            i.call({ next: null }, e).next();
          } catch (s) {
            return !0;
          }
      };
    },
    4549(t, e, i) {
      var s = i(4576);
      t.exports = function (t, e) {
        var i = s.Iterator,
          n = i && i.prototype,
          r = n && n[t],
          a = !1;
        if (r)
          try {
            r.call(
              {
                next: function () {
                  return { done: !0 };
                },
                return: function () {
                  a = !0;
                },
              },
              -1,
            );
          } catch (o) {
            o instanceof e || (a = !1);
          }
        if (!a) return r;
      };
    },
    7657(t, e, i) {
      var s,
        n,
        r,
        a = i(9039),
        o = i(4901),
        l = i(34),
        h = i(2360),
        c = i(2787),
        d = i(6840),
        u = i(8227),
        p = i(6395),
        g = u("iterator"),
        m = !1;
      ([].keys &&
        ("next" in (r = [].keys())
          ? (n = c(c(r))) !== Object.prototype && (s = n)
          : (m = !0)),
        !l(s) ||
        a(function () {
          var t = {};
          return s[g].call(t) !== t;
        })
          ? (s = {})
          : p && (s = h(s)),
        o(s[g]) ||
          d(s, g, function () {
            return this;
          }),
        (t.exports = { IteratorPrototype: s, BUGGY_SAFARI_ITERATORS: m }));
    },
    6269(t) {
      t.exports = {};
    },
    6198(t, e, i) {
      var s = i(8014);
      t.exports = function (t) {
        return s(t.length);
      };
    },
    283(t, e, i) {
      var s = i(9504),
        n = i(9039),
        r = i(4901),
        a = i(9297),
        o = i(3724),
        l = i(350).CONFIGURABLE,
        h = i(3706),
        c = i(1181),
        d = c.enforce,
        u = c.get,
        p = String,
        g = Object.defineProperty,
        m = s("".slice),
        f = s("".replace),
        b = s([].join),
        v =
          o &&
          !n(function () {
            return 8 !== g(function () {}, "length", { value: 8 }).length;
          }),
        y = String(String).split("String"),
        w = (t.exports = function (t, e, i) {
          ("Symbol(" === m(p(e), 0, 7) &&
            (e = "[" + f(p(e), /^Symbol\(([^)]*)\).*$/, "$1") + "]"),
            i && i.getter && (e = "get " + e),
            i && i.setter && (e = "set " + e),
            (!a(t, "name") || (l && t.name !== e)) &&
              (o ? g(t, "name", { value: e, configurable: !0 }) : (t.name = e)),
            v &&
              i &&
              a(i, "arity") &&
              t.length !== i.arity &&
              g(t, "length", { value: i.arity }));
          try {
            i && a(i, "constructor") && i.constructor
              ? o && g(t, "prototype", { writable: !1 })
              : t.prototype && (t.prototype = void 0);
          } catch (n) {}
          var s = d(t);
          return (
            a(s, "source") || (s.source = b(y, "string" == typeof e ? e : "")),
            t
          );
        });
      Function.prototype.toString = w(function () {
        return (r(this) && u(this).source) || h(this);
      }, "toString");
    },
    2248(t, e, i) {
      var s = i(9504),
        n = Map.prototype;
      t.exports = {
        Map: Map,
        set: s(n.set),
        get: s(n.get),
        has: s(n.has),
        remove: s(n.delete),
        proto: n,
      };
    },
    741(t) {
      var e = Math.ceil,
        i = Math.floor;
      t.exports =
        Math.trunc ||
        function (t) {
          var s = +t;
          return (s > 0 ? i : e)(s);
        };
    },
    7819(t, e, i) {
      var s = i(9039);
      t.exports = !s(function () {
        var t = "9007199254740993",
          e = JSON.rawJSON(t);
        return !JSON.isRawJSON(e) || JSON.stringify(e) !== t;
      });
    },
    6043(t, e, i) {
      var s = i(9306),
        n = TypeError,
        r = function (t) {
          var e, i;
          ((this.promise = new t(function (t, s) {
            if (void 0 !== e || void 0 !== i)
              throw new n("Bad Promise constructor");
            ((e = t), (i = s));
          })),
            (this.resolve = s(e)),
            (this.reject = s(i)));
        };
      t.exports.f = function (t) {
        return new r(t);
      };
    },
    2603(t, e, i) {
      var s = i(655);
      t.exports = function (t, e) {
        return void 0 === t ? (arguments.length < 2 ? "" : e) : s(t);
      };
    },
    4149(t) {
      var e = RangeError;
      t.exports = function (t) {
        if (t == t) return t;
        throw new e("NaN is not allowed");
      };
    },
    2360(t, e, i) {
      var s,
        n = i(8551),
        r = i(6801),
        a = i(8727),
        o = i(421),
        l = i(397),
        h = i(4055),
        c = i(6119),
        d = "prototype",
        u = "script",
        p = c("IE_PROTO"),
        g = function () {},
        m = function (t) {
          return "<" + u + ">" + t + "</" + u + ">";
        },
        f = function (t) {
          (t.write(m("")), t.close());
          var e = t.parentWindow.Object;
          return ((t = null), e);
        },
        b = function () {
          try {
            s = new ActiveXObject("htmlfile");
          } catch (r) {}
          var t, e, i;
          b =
            "undefined" != typeof document
              ? document.domain && s
                ? f(s)
                : ((e = h("iframe")),
                  (i = "java" + u + ":"),
                  (e.style.display = "none"),
                  l.appendChild(e),
                  (e.src = String(i)),
                  (t = e.contentWindow.document).open(),
                  t.write(m("document.F=Object")),
                  t.close(),
                  t.F)
              : f(s);
          for (var n = a.length; n--; ) delete b[d][a[n]];
          return b();
        };
      ((o[p] = !0),
        (t.exports =
          Object.create ||
          function (t, e) {
            var i;
            return (
              null !== t
                ? ((g[d] = n(t)), (i = new g()), (g[d] = null), (i[p] = t))
                : (i = b()),
              void 0 === e ? i : r.f(i, e)
            );
          }));
    },
    6801(t, e, i) {
      var s = i(3724),
        n = i(8686),
        r = i(4913),
        a = i(8551),
        o = i(5397),
        l = i(1072);
      e.f =
        s && !n
          ? Object.defineProperties
          : function (t, e) {
              a(t);
              for (var i, s = o(e), n = l(e), h = n.length, c = 0; h > c; )
                r.f(t, (i = n[c++]), s[i]);
              return t;
            };
    },
    4913(t, e, i) {
      var s = i(3724),
        n = i(5917),
        r = i(8686),
        a = i(8551),
        o = i(6969),
        l = TypeError,
        h = Object.defineProperty,
        c = Object.getOwnPropertyDescriptor,
        d = "enumerable",
        u = "configurable",
        p = "writable";
      e.f = s
        ? r
          ? function (t, e, i) {
              if (
                (a(t),
                (e = o(e)),
                a(i),
                "function" == typeof t &&
                  "prototype" === e &&
                  "value" in i &&
                  p in i &&
                  !i[p])
              ) {
                var s = c(t, e);
                s &&
                  s[p] &&
                  ((t[e] = i.value),
                  (i = {
                    configurable: u in i ? i[u] : s[u],
                    enumerable: d in i ? i[d] : s[d],
                    writable: !1,
                  }));
              }
              return h(t, e, i);
            }
          : h
        : function (t, e, i) {
            if ((a(t), (e = o(e)), a(i), n))
              try {
                return h(t, e, i);
              } catch (s) {}
            if ("get" in i || "set" in i)
              throw new l("Accessors not supported");
            return ("value" in i && (t[e] = i.value), t);
          };
    },
    7347(t, e, i) {
      var s = i(3724),
        n = i(9565),
        r = i(8773),
        a = i(6980),
        o = i(5397),
        l = i(6969),
        h = i(9297),
        c = i(5917),
        d = Object.getOwnPropertyDescriptor;
      e.f = s
        ? d
        : function (t, e) {
            if (((t = o(t)), (e = l(e)), c))
              try {
                return d(t, e);
              } catch (i) {}
            if (h(t, e)) return a(!n(r.f, t, e), t[e]);
          };
    },
    8480(t, e, i) {
      var s = i(1828),
        n = i(8727).concat("length", "prototype");
      e.f =
        Object.getOwnPropertyNames ||
        function (t) {
          return s(t, n);
        };
    },
    3717(t, e) {
      e.f = Object.getOwnPropertySymbols;
    },
    2787(t, e, i) {
      var s = i(9297),
        n = i(4901),
        r = i(8981),
        a = i(6119),
        o = i(2211),
        l = a("IE_PROTO"),
        h = Object,
        c = h.prototype;
      t.exports = o
        ? h.getPrototypeOf
        : function (t) {
            var e = r(t);
            if (s(e, l)) return e[l];
            var i = e.constructor;
            return n(i) && e instanceof i
              ? i.prototype
              : e instanceof h
                ? c
                : null;
          };
    },
    1625(t, e, i) {
      var s = i(9504);
      t.exports = s({}.isPrototypeOf);
    },
    1828(t, e, i) {
      var s = i(9504),
        n = i(9297),
        r = i(5397),
        a = i(9617).indexOf,
        o = i(421),
        l = s([].push);
      t.exports = function (t, e) {
        var i,
          s = r(t),
          h = 0,
          c = [];
        for (i in s) !n(o, i) && n(s, i) && l(c, i);
        for (; e.length > h; ) n(s, (i = e[h++])) && (~a(c, i) || l(c, i));
        return c;
      };
    },
    1072(t, e, i) {
      var s = i(1828),
        n = i(8727);
      t.exports =
        Object.keys ||
        function (t) {
          return s(t, n);
        };
    },
    8773(t, e) {
      var i = {}.propertyIsEnumerable,
        s = Object.getOwnPropertyDescriptor,
        n = s && !i.call({ 1: 2 }, 1);
      e.f = n
        ? function (t) {
            var e = s(this, t);
            return !!e && e.enumerable;
          }
        : i;
    },
    2967(t, e, i) {
      var s = i(6706),
        n = i(34),
        r = i(7750),
        a = i(3506);
      t.exports =
        Object.setPrototypeOf ||
        ("__proto__" in {}
          ? (function () {
              var t,
                e = !1,
                i = {};
              try {
                ((t = s(Object.prototype, "__proto__", "set"))(i, []),
                  (e = i instanceof Array));
              } catch (o) {}
              return function (i, s) {
                return (
                  r(i),
                  a(s),
                  n(i) ? (e ? t(i, s) : (i.__proto__ = s), i) : i
                );
              };
            })()
          : void 0);
    },
    4270(t, e, i) {
      var s = i(9565),
        n = i(4901),
        r = i(34),
        a = TypeError;
      t.exports = function (t, e) {
        var i, o;
        if ("string" === e && n((i = t.toString)) && !r((o = s(i, t))))
          return o;
        if (n((i = t.valueOf)) && !r((o = s(i, t)))) return o;
        if ("string" !== e && n((i = t.toString)) && !r((o = s(i, t))))
          return o;
        throw new a("Can't convert object to primitive value");
      };
    },
    5031(t, e, i) {
      var s = i(7751),
        n = i(9504),
        r = i(8480),
        a = i(3717),
        o = i(8551),
        l = n([].concat);
      t.exports =
        s("Reflect", "ownKeys") ||
        function (t) {
          var e = r.f(o(t)),
            i = a.f;
          return i ? l(e, i(t)) : e;
        };
    },
    8235(t, e, i) {
      var s = i(9504),
        n = i(9297),
        r = SyntaxError,
        a = parseInt,
        o = String.fromCharCode,
        l = s("".charAt),
        h = s("".slice),
        c = s(/./.exec),
        d = {
          '\\"': '"',
          "\\\\": "\\",
          "\\/": "/",
          "\\b": "\b",
          "\\f": "\f",
          "\\n": "\n",
          "\\r": "\r",
          "\\t": "\t",
        },
        u = /^[\da-f]{4}$/i,
        p = /^[\u0000-\u001F]$/;
      t.exports = function (t, e) {
        for (var i = !0, s = ""; e < t.length; ) {
          var g = l(t, e);
          if ("\\" === g) {
            var m = h(t, e, e + 2);
            if (n(d, m)) ((s += d[m]), (e += 2));
            else {
              if ("\\u" !== m)
                throw new r('Unknown escape sequence: "' + m + '"');
              var f = h(t, (e += 2), e + 4);
              if (!c(u, f)) throw new r("Bad Unicode escape at: " + e);
              ((s += o(a(f, 16))), (e += 4));
            }
          } else {
            if ('"' === g) {
              ((i = !1), e++);
              break;
            }
            if (c(p, g))
              throw new r("Bad control character in string literal at: " + e);
            ((s += g), e++);
          }
        }
        if (i) throw new r("Unterminated string at: " + e);
        return { value: s, end: e };
      };
    },
    1103(t) {
      t.exports = function (t) {
        try {
          return { error: !1, value: t() };
        } catch (e) {
          return { error: !0, value: e };
        }
      };
    },
    7750(t, e, i) {
      var s = i(4117),
        n = TypeError;
      t.exports = function (t) {
        if (s(t)) throw new n("Can't call method on " + t);
        return t;
      };
    },
    9286(t, e, i) {
      var s = i(4402),
        n = i(8469),
        r = s.Set,
        a = s.add;
      t.exports = function (t) {
        var e = new r();
        return (
          n(t, function (t) {
            a(e, t);
          }),
          e
        );
      };
    },
    3440(t, e, i) {
      var s = i(7080),
        n = i(4402),
        r = i(9286),
        a = i(5170),
        o = i(3789),
        l = i(8469),
        h = i(507),
        c = n.has,
        d = n.remove;
      t.exports = function (t) {
        var e = s(this),
          i = o(t),
          n = r(e);
        return (
          a(e) <= i.size
            ? l(e, function (t) {
                i.includes(t) && d(n, t);
              })
            : h(i.getIterator(), function (t) {
                c(n, t) && d(n, t);
              }),
          n
        );
      };
    },
    4402(t, e, i) {
      var s = i(9504),
        n = Set.prototype;
      t.exports = {
        Set: Set,
        add: s(n.add),
        has: s(n.has),
        remove: s(n.delete),
        proto: n,
      };
    },
    8750(t, e, i) {
      var s = i(7080),
        n = i(4402),
        r = i(5170),
        a = i(3789),
        o = i(8469),
        l = i(507),
        h = n.Set,
        c = n.add,
        d = n.has;
      t.exports = function (t) {
        var e = s(this),
          i = a(t),
          n = new h();
        return (
          r(e) > i.size
            ? l(i.getIterator(), function (t) {
                d(e, t) && c(n, t);
              })
            : o(e, function (t) {
                i.includes(t) && c(n, t);
              }),
          n
        );
      };
    },
    4449(t, e, i) {
      var s = i(7080),
        n = i(4402).has,
        r = i(5170),
        a = i(3789),
        o = i(8469),
        l = i(507),
        h = i(9539);
      t.exports = function (t) {
        var e = s(this),
          i = a(t);
        if (r(e) <= i.size)
          return (
            !1 !==
            o(
              e,
              function (t) {
                if (i.includes(t)) return !1;
              },
              !0,
            )
          );
        var c = i.getIterator();
        return (
          !1 !==
          l(c, function (t) {
            if (n(e, t)) return h(c, "normal", !1);
          })
        );
      };
    },
    3838(t, e, i) {
      var s = i(7080),
        n = i(5170),
        r = i(8469),
        a = i(3789);
      t.exports = function (t) {
        var e = s(this),
          i = a(t);
        return (
          !(n(e) > i.size) &&
          !1 !==
            r(
              e,
              function (t) {
                if (!i.includes(t)) return !1;
              },
              !0,
            )
        );
      };
    },
    8527(t, e, i) {
      var s = i(7080),
        n = i(4402).has,
        r = i(5170),
        a = i(3789),
        o = i(507),
        l = i(9539);
      t.exports = function (t) {
        var e = s(this),
          i = a(t);
        if (r(e) < i.size) return !1;
        var h = i.getIterator();
        return (
          !1 !==
          o(h, function (t) {
            if (!n(e, t)) return l(h, "normal", !1);
          })
        );
      };
    },
    8469(t, e, i) {
      var s = i(9504),
        n = i(507),
        r = i(4402),
        a = r.Set,
        o = r.proto,
        l = s(o.forEach),
        h = s(o.keys),
        c = h(new a()).next;
      t.exports = function (t, e, i) {
        return i ? n({ iterator: h(t), next: c }, e) : l(t, e);
      };
    },
    4916(t, e, i) {
      var s = i(7751),
        n = function (t) {
          return {
            size: t,
            has: function () {
              return !1;
            },
            keys: function () {
              return {
                next: function () {
                  return { done: !0 };
                },
              };
            },
          };
        },
        r = function (t) {
          return {
            size: t,
            has: function () {
              return !0;
            },
            keys: function () {
              throw new Error("e");
            },
          };
        };
      t.exports = function (t, e) {
        var i = s("Set");
        try {
          new i()[t](n(0));
          try {
            return (new i()[t](n(-1)), !1);
          } catch (a) {
            if (!e) return !0;
            try {
              return (new i()[t](r(-1 / 0)), !1);
            } catch (o) {
              return e(new i([1, 2])[t](r(1 / 0)));
            }
          }
        } catch (o) {
          return !1;
        }
      };
    },
    9835(t) {
      t.exports = function (t) {
        try {
          var e = new Set(),
            i = {
              size: 0,
              has: function () {
                return !0;
              },
              keys: function () {
                return Object.defineProperty({}, "next", {
                  get: function () {
                    return (
                      e.clear(),
                      e.add(4),
                      function () {
                        return { done: !0 };
                      }
                    );
                  },
                });
              },
            },
            s = e[t](i);
          return 1 === s.size && 4 === s.values().next().value;
        } catch (n) {
          return !1;
        }
      };
    },
    5170(t, e, i) {
      var s = i(6706),
        n = i(4402);
      t.exports =
        s(n.proto, "size", "get") ||
        function (t) {
          return t.size;
        };
    },
    3650(t, e, i) {
      var s = i(7080),
        n = i(4402),
        r = i(9286),
        a = i(3789),
        o = i(507),
        l = n.add,
        h = n.has,
        c = n.remove;
      t.exports = function (t) {
        var e = s(this),
          i = a(t).getIterator(),
          n = r(e);
        return (
          o(i, function (t) {
            h(e, t) ? c(n, t) : l(n, t);
          }),
          n
        );
      };
    },
    4204(t, e, i) {
      var s = i(7080),
        n = i(4402).add,
        r = i(9286),
        a = i(3789),
        o = i(507);
      t.exports = function (t) {
        var e = s(this),
          i = a(t).getIterator(),
          l = r(e);
        return (
          o(i, function (t) {
            n(l, t);
          }),
          l
        );
      };
    },
    6119(t, e, i) {
      var s = i(5745),
        n = i(3392),
        r = s("keys");
      t.exports = function (t) {
        return r[t] || (r[t] = n(t));
      };
    },
    7629(t, e, i) {
      var s = i(6395),
        n = i(4576),
        r = i(9433),
        a = "__core-js_shared__",
        o = (t.exports = n[a] || r(a, {}));
      (o.versions || (o.versions = [])).push({
        version: "3.48.0",
        mode: s ? "pure" : "global",
        copyright:
          "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
        license: "https://github.com/zloirock/core-js/blob/v3.48.0/LICENSE",
        source: "https://github.com/zloirock/core-js",
      });
    },
    5745(t, e, i) {
      var s = i(7629);
      t.exports = function (t, e) {
        return s[t] || (s[t] = e || {});
      };
    },
    1548(t, e, i) {
      var s = i(4576),
        n = i(9039),
        r = i(9519),
        a = i(4215),
        o = s.structuredClone;
      t.exports =
        !!o &&
        !n(function () {
          if (
            ("DENO" === a && r > 92) ||
            ("NODE" === a && r > 94) ||
            ("BROWSER" === a && r > 97)
          )
            return !1;
          var t = new ArrayBuffer(8),
            e = o(t, { transfer: [t] });
          return 0 !== t.byteLength || 8 !== e.byteLength;
        });
    },
    4495(t, e, i) {
      var s = i(9519),
        n = i(9039),
        r = i(4576).String;
      t.exports =
        !!Object.getOwnPropertySymbols &&
        !n(function () {
          var t = Symbol("symbol detection");
          return (
            !r(t) ||
            !(Object(t) instanceof Symbol) ||
            (!Symbol.sham && s && s < 41)
          );
        });
    },
    5610(t, e, i) {
      var s = i(1291),
        n = Math.max,
        r = Math.min;
      t.exports = function (t, e) {
        var i = s(t);
        return i < 0 ? n(i + e, 0) : r(i, e);
      };
    },
    5854(t, e, i) {
      var s = i(2777),
        n = TypeError;
      t.exports = function (t) {
        var e = s(t, "number");
        if ("number" == typeof e) throw new n("Can't convert number to bigint");
        return BigInt(e);
      };
    },
    7696(t, e, i) {
      var s = i(1291),
        n = i(8014),
        r = RangeError;
      t.exports = function (t) {
        if (void 0 === t) return 0;
        var e = s(t),
          i = n(e);
        if (e !== i) throw new r("Wrong length or index");
        return i;
      };
    },
    5397(t, e, i) {
      var s = i(7055),
        n = i(7750);
      t.exports = function (t) {
        return s(n(t));
      };
    },
    1291(t, e, i) {
      var s = i(741);
      t.exports = function (t) {
        var e = +t;
        return e != e || 0 === e ? 0 : s(e);
      };
    },
    8014(t, e, i) {
      var s = i(1291),
        n = Math.min;
      t.exports = function (t) {
        var e = s(t);
        return e > 0 ? n(e, 9007199254740991) : 0;
      };
    },
    8981(t, e, i) {
      var s = i(7750),
        n = Object;
      t.exports = function (t) {
        return n(s(t));
      };
    },
    9590(t, e, i) {
      var s = i(1291),
        n = RangeError;
      t.exports = function (t) {
        var e = s(t);
        if (e < 0) throw new n("The argument can't be less than 0");
        return e;
      };
    },
    2777(t, e, i) {
      var s = i(9565),
        n = i(34),
        r = i(757),
        a = i(5966),
        o = i(4270),
        l = i(8227),
        h = TypeError,
        c = l("toPrimitive");
      t.exports = function (t, e) {
        if (!n(t) || r(t)) return t;
        var i,
          l = a(t, c);
        if (l) {
          if (
            (void 0 === e && (e = "default"), (i = s(l, t, e)), !n(i) || r(i))
          )
            return i;
          throw new h("Can't convert object to primitive value");
        }
        return (void 0 === e && (e = "number"), o(t, e));
      };
    },
    6969(t, e, i) {
      var s = i(2777),
        n = i(757);
      t.exports = function (t) {
        var e = s(t, "string");
        return n(e) ? e : e + "";
      };
    },
    2140(t, e, i) {
      var s = {};
      ((s[i(8227)("toStringTag")] = "z"),
        (t.exports = "[object z]" === String(s)));
    },
    655(t, e, i) {
      var s = i(6955),
        n = String;
      t.exports = function (t) {
        if ("Symbol" === s(t))
          throw new TypeError("Cannot convert a Symbol value to a string");
        return n(t);
      };
    },
    6823(t) {
      var e = String;
      t.exports = function (t) {
        try {
          return e(t);
        } catch (i) {
          return "Object";
        }
      };
    },
    3392(t, e, i) {
      var s = i(9504),
        n = 0,
        r = Math.random(),
        a = s((1.1).toString);
      t.exports = function (t) {
        return "Symbol(" + (void 0 === t ? "" : t) + ")_" + a(++n + r, 36);
      };
    },
    9143(t, e, i) {
      var s = i(4576),
        n = i(9504),
        r = i(3972),
        a = i(3463),
        o = i(9297),
        l = i(2804),
        h = i(944),
        c = i(5169),
        d = l.c2i,
        u = l.c2iUrl,
        p = s.SyntaxError,
        g = s.TypeError,
        m = n("".charAt),
        f = function (t, e) {
          for (var i = t.length; e < i; e++) {
            var s = m(t, e);
            if (
              " " !== s &&
              "\t" !== s &&
              "\n" !== s &&
              "\f" !== s &&
              "\r" !== s
            )
              break;
          }
          return e;
        },
        b = function (t, e, i) {
          var s = t.length;
          s < 4 && (t += 2 === s ? "AA" : "A");
          var n =
              (e[m(t, 0)] << 18) +
              (e[m(t, 1)] << 12) +
              (e[m(t, 2)] << 6) +
              e[m(t, 3)],
            r = [(n >> 16) & 255, (n >> 8) & 255, 255 & n];
          if (2 === s) {
            if (i && 0 !== r[1]) throw new p("Extra bits");
            return [r[0]];
          }
          if (3 === s) {
            if (i && 0 !== r[2]) throw new p("Extra bits");
            return [r[0], r[1]];
          }
          return r;
        },
        v = function (t, e, i) {
          for (var s = e.length, n = 0; n < s; n++) t[i + n] = e[n];
          return i + s;
        };
      t.exports = function (t, e, i, s) {
        (a(t), r(e));
        var n = "base64" === h(e) ? d : u,
          l = e ? e.lastChunkHandling : void 0;
        if (
          (void 0 === l && (l = "loose"),
          "loose" !== l && "strict" !== l && "stop-before-partial" !== l)
        )
          throw new g("Incorrect `lastChunkHandling` option");
        i && c(i.buffer);
        var y = t.length,
          w = i || [],
          A = 0,
          x = 0,
          S = "",
          E = 0;
        if (s)
          for (;;) {
            if ((E = f(t, E)) === y) {
              if (S.length > 0) {
                if ("stop-before-partial" === l) break;
                if ("loose" !== l) throw new p("Missing padding");
                if (1 === S.length)
                  throw new p(
                    "Malformed padding: exactly one additional character",
                  );
                A = v(w, b(S, n, !1), A);
              }
              x = y;
              break;
            }
            var C = m(t, E);
            if ((++E, "=" === C)) {
              if (S.length < 2) throw new p("Padding is too early");
              if (((E = f(t, E)), 2 === S.length)) {
                if (E === y) {
                  if ("stop-before-partial" === l) break;
                  throw new p("Malformed padding: only one =");
                }
                "=" === m(t, E) && (++E, (E = f(t, E)));
              }
              if (E < y) throw new p("Unexpected character after padding");
              ((A = v(w, b(S, n, "strict" === l), A)), (x = y));
              break;
            }
            if (!o(n, C)) throw new p("Unexpected character");
            var _ = s - A;
            if ((1 === _ && 2 === S.length) || (2 === _ && 3 === S.length))
              break;
            if (
              4 === (S += C).length &&
              ((A = v(w, b(S, n, !1), A)), (S = ""), (x = E), A === s)
            )
              break;
          }
        return { bytes: w, read: x, written: A };
      };
    },
    2303(t, e, i) {
      var s = i(4576),
        n = i(9504),
        r = s.Uint8Array,
        a = s.SyntaxError,
        o = s.parseInt,
        l = Math.min,
        h = /[^\da-f]/i,
        c = n(h.exec),
        d = n("".slice);
      t.exports = function (t, e) {
        var i = t.length;
        if (i % 2 != 0)
          throw new a("String should be an even number of characters");
        for (
          var s = e ? l(e.length, i / 2) : i / 2,
            n = e || new r(s),
            u = 0,
            p = 0;
          p < s;
        ) {
          var g = d(t, u, (u += 2));
          if (c(h, g)) throw new a("String should only contain hex characters");
          n[p++] = o(g, 16);
        }
        return { bytes: n, read: u };
      };
    },
    7416(t, e, i) {
      var s = i(9039),
        n = i(8227),
        r = i(3724),
        a = i(6395),
        o = n("iterator");
      t.exports = !s(function () {
        var t = new URL("b?a=1&b=2&c=3", "https://a"),
          e = t.searchParams,
          i = new URLSearchParams("a=1&a=2&b=3"),
          s = "";
        return (
          (t.pathname = "c%20d"),
          e.forEach(function (t, i) {
            (e.delete("b"), (s += i + t));
          }),
          i.delete("a", 2),
          i.delete("b", void 0),
          (a &&
            (!t.toJSON ||
              !i.has("a", 1) ||
              i.has("a", 2) ||
              !i.has("a", void 0) ||
              i.has("b"))) ||
            (!e.size && (a || !r)) ||
            !e.sort ||
            "https://a/c%20d?a=1&c=3" !== t.href ||
            "3" !== e.get("c") ||
            "a=1" !== String(new URLSearchParams("?a=1")) ||
            !e[o] ||
            "a" !== new URL("https://a@b").username ||
            "b" !== new URLSearchParams(new URLSearchParams("a=b")).get("a") ||
            "xn--e1aybc" !== new URL("https://тест").host ||
            "#%D0%B1" !== new URL("https://a#б").hash ||
            "a1c3" !== s ||
            "x" !== new URL("https://x", void 0).host
        );
      });
    },
    7040(t, e, i) {
      var s = i(4495);
      t.exports = s && !Symbol.sham && "symbol" == typeof Symbol.iterator;
    },
    8686(t, e, i) {
      var s = i(3724),
        n = i(9039);
      t.exports =
        s &&
        n(function () {
          return (
            42 !==
            Object.defineProperty(function () {}, "prototype", {
              value: 42,
              writable: !1,
            }).prototype
          );
        });
    },
    2812(t) {
      var e = TypeError;
      t.exports = function (t, i) {
        if (t < i) throw new e("Not enough arguments");
        return t;
      };
    },
    8622(t, e, i) {
      var s = i(4576),
        n = i(4901),
        r = s.WeakMap;
      t.exports = n(r) && /native code/.test(String(r));
    },
    4995(t, e, i) {
      var s = i(9504),
        n = WeakMap.prototype;
      t.exports = {
        WeakMap: WeakMap,
        set: s(n.set),
        get: s(n.get),
        has: s(n.has),
        remove: s(n.delete),
      };
    },
    8227(t, e, i) {
      var s = i(4576),
        n = i(5745),
        r = i(9297),
        a = i(3392),
        o = i(4495),
        l = i(7040),
        h = s.Symbol,
        c = n("wks"),
        d = l ? h.for || h : (h && h.withoutSetter) || a;
      t.exports = function (t) {
        return (
          r(c, t) || (c[t] = o && r(h, t) ? h[t] : d("Symbol." + t)),
          c[t]
        );
      };
    },
    6573(t, e, i) {
      var s = i(3724),
        n = i(2106),
        r = i(3238),
        a = ArrayBuffer.prototype;
      s &&
        !("detached" in a) &&
        n(a, "detached", {
          configurable: !0,
          get: function () {
            return r(this);
          },
        });
    },
    7936(t, e, i) {
      var s = i(6518),
        n = i(5636);
      n &&
        s(
          { target: "ArrayBuffer", proto: !0 },
          {
            transferToFixedLength: function () {
              return n(this, arguments.length ? arguments[0] : void 0, !1);
            },
          },
        );
    },
    8100(t, e, i) {
      var s = i(6518),
        n = i(5636);
      n &&
        s(
          { target: "ArrayBuffer", proto: !0 },
          {
            transfer: function () {
              return n(this, arguments.length ? arguments[0] : void 0, !0);
            },
          },
        );
    },
    4114(t, e, i) {
      var s = i(6518),
        n = i(8981),
        r = i(6198),
        a = i(4527),
        o = i(6837);
      s(
        {
          target: "Array",
          proto: !0,
          arity: 1,
          forced:
            i(9039)(function () {
              return 4294967297 !== [].push.call({ length: 4294967296 }, 1);
            }) ||
            !(function () {
              try {
                Object.defineProperty([], "length", { writable: !1 }).push();
              } catch (t) {
                return t instanceof TypeError;
              }
            })(),
        },
        {
          push: function (t) {
            var e = n(this),
              i = r(e),
              s = arguments.length;
            o(i + s);
            for (var l = 0; l < s; l++) ((e[i] = arguments[l]), i++);
            return (a(e, i), i);
          },
        },
      );
    },
    8111(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(679),
        a = i(8551),
        o = i(4901),
        l = i(2787),
        h = i(2106),
        c = i(4659),
        d = i(9039),
        u = i(9297),
        p = i(8227),
        g = i(7657).IteratorPrototype,
        m = i(3724),
        f = i(6395),
        b = "constructor",
        v = "Iterator",
        y = p("toStringTag"),
        w = TypeError,
        A = n[v],
        x =
          f ||
          !o(A) ||
          A.prototype !== g ||
          !d(function () {
            A({});
          }),
        S = function () {
          if ((r(this, g), l(this) === g))
            throw new w("Abstract class Iterator not directly constructable");
        },
        E = function (t, e) {
          m
            ? h(g, t, {
                configurable: !0,
                get: function () {
                  return e;
                },
                set: function (e) {
                  if ((a(this), this === g))
                    throw new w("You can't redefine this property");
                  u(this, t) ? (this[t] = e) : c(this, t, e);
                },
              })
            : (g[t] = e);
        };
      (u(g, y) || E(y, v),
        (!x && u(g, b) && g[b] !== Object) || E(b, S),
        (S.prototype = g),
        s({ global: !0, constructor: !0, forced: x }, { Iterator: S }));
    },
    9314(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(8551),
        a = i(1767),
        o = i(4149),
        l = i(9590),
        h = i(9539),
        c = i(9462),
        d = i(684),
        u = i(4549),
        p = i(6395),
        g = !p && !d("drop", 0),
        m = !p && !g && u("drop", RangeError),
        f = p || g || m,
        b = c(function () {
          for (var t, e = this.iterator, i = this.next; this.remaining; )
            if ((this.remaining--, (t = r(n(i, e))), (this.done = !!t.done)))
              return;
          if (((t = r(n(i, e))), !(this.done = !!t.done))) return t.value;
        });
      s(
        { target: "Iterator", proto: !0, real: !0, forced: f },
        {
          drop: function (t) {
            var e;
            r(this);
            try {
              e = l(o(+t));
            } catch (i) {
              h(this, "throw", i);
            }
            return m ? n(m, this, e) : new b(a(this), { remaining: e });
          },
        },
      );
    },
    1148(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(2652),
        a = i(9306),
        o = i(8551),
        l = i(1767),
        h = i(9539),
        c = i(4549)("every", TypeError);
      s(
        { target: "Iterator", proto: !0, real: !0, forced: c },
        {
          every: function (t) {
            o(this);
            try {
              a(t);
            } catch (s) {
              h(this, "throw", s);
            }
            if (c) return n(c, this, t);
            var e = l(this),
              i = 0;
            return !r(
              e,
              function (e, s) {
                if (!t(e, i++)) return s();
              },
              { IS_RECORD: !0, INTERRUPTED: !0 },
            ).stopped;
          },
        },
      );
    },
    2489(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(9306),
        a = i(8551),
        o = i(1767),
        l = i(9462),
        h = i(6319),
        c = i(6395),
        d = i(9539),
        u = i(684),
        p = i(4549),
        g = !c && !u("filter", function () {}),
        m = !c && !g && p("filter", TypeError),
        f = c || g || m,
        b = l(function () {
          for (
            var t, e, i = this.iterator, s = this.predicate, r = this.next;
            ;
          ) {
            if (((t = a(n(r, i))), (this.done = !!t.done))) return;
            if (((e = t.value), h(i, s, [e, this.counter++], !0))) return e;
          }
        });
      s(
        { target: "Iterator", proto: !0, real: !0, forced: f },
        {
          filter: function (t) {
            a(this);
            try {
              r(t);
            } catch (e) {
              d(this, "throw", e);
            }
            return m ? n(m, this, t) : new b(o(this), { predicate: t });
          },
        },
      );
    },
    116(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(2652),
        a = i(9306),
        o = i(8551),
        l = i(1767),
        h = i(9539),
        c = i(4549)("find", TypeError);
      s(
        { target: "Iterator", proto: !0, real: !0, forced: c },
        {
          find: function (t) {
            o(this);
            try {
              a(t);
            } catch (s) {
              h(this, "throw", s);
            }
            if (c) return n(c, this, t);
            var e = l(this),
              i = 0;
            return r(
              e,
              function (e, s) {
                if (t(e, i++)) return s(e);
              },
              { IS_RECORD: !0, INTERRUPTED: !0 },
            ).result;
          },
        },
      );
    },
    531(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(9306),
        a = i(8551),
        o = i(1767),
        l = i(8646),
        h = i(9462),
        c = i(9539),
        d = i(6395),
        u = i(684),
        p = i(4549),
        g = !d && !u("flatMap", function () {}),
        m = !d && !g && p("flatMap", TypeError),
        f =
          d ||
          g ||
          m ||
          (function () {
            try {
              var t = Iterator.prototype.flatMap.call(
                new Map([[4, 5]]).entries(),
                function (t) {
                  return t;
                },
              );
              (t.next(), t.return());
            } catch (e) {
              return !0;
            }
          })(),
        b = h(function () {
          for (var t, e, i = this.iterator, s = this.mapper; ; ) {
            if ((e = this.inner))
              try {
                if (!(t = a(n(e.next, e.iterator))).done) return t.value;
                this.inner = null;
              } catch (r) {
                c(i, "throw", r);
              }
            if (((t = a(n(this.next, i))), (this.done = !!t.done))) return;
            try {
              this.inner = l(s(t.value, this.counter++), !1);
            } catch (r) {
              c(i, "throw", r);
            }
          }
        });
      s(
        { target: "Iterator", proto: !0, real: !0, forced: f },
        {
          flatMap: function (t) {
            a(this);
            try {
              r(t);
            } catch (e) {
              c(this, "throw", e);
            }
            return m
              ? n(m, this, t)
              : new b(o(this), { mapper: t, inner: null });
          },
        },
      );
    },
    7588(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(2652),
        a = i(9306),
        o = i(8551),
        l = i(1767),
        h = i(9539),
        c = i(4549)("forEach", TypeError);
      s(
        { target: "Iterator", proto: !0, real: !0, forced: c },
        {
          forEach: function (t) {
            o(this);
            try {
              a(t);
            } catch (s) {
              h(this, "throw", s);
            }
            if (c) return n(c, this, t);
            var e = l(this),
              i = 0;
            r(
              e,
              function (e) {
                t(e, i++);
              },
              { IS_RECORD: !0 },
            );
          },
        },
      );
    },
    1701(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(9306),
        a = i(8551),
        o = i(1767),
        l = i(9462),
        h = i(6319),
        c = i(9539),
        d = i(684),
        u = i(4549),
        p = i(6395),
        g = !p && !d("map", function () {}),
        m = !p && !g && u("map", TypeError),
        f = p || g || m,
        b = l(function () {
          var t = this.iterator,
            e = a(n(this.next, t));
          if (!(this.done = !!e.done))
            return h(t, this.mapper, [e.value, this.counter++], !0);
        });
      s(
        { target: "Iterator", proto: !0, real: !0, forced: f },
        {
          map: function (t) {
            a(this);
            try {
              r(t);
            } catch (e) {
              c(this, "throw", e);
            }
            return m ? n(m, this, t) : new b(o(this), { mapper: t });
          },
        },
      );
    },
    8237(t, e, i) {
      var s = i(6518),
        n = i(2652),
        r = i(9306),
        a = i(8551),
        o = i(1767),
        l = i(9539),
        h = i(4549),
        c = i(8745),
        d = i(9039),
        u = TypeError,
        p = d(function () {
          [].keys().reduce(function () {}, void 0);
        }),
        g = !p && h("reduce", u);
      s(
        { target: "Iterator", proto: !0, real: !0, forced: p || g },
        {
          reduce: function (t) {
            a(this);
            try {
              r(t);
            } catch (d) {
              l(this, "throw", d);
            }
            var e = arguments.length < 2,
              i = e ? void 0 : arguments[1];
            if (g) return c(g, this, e ? [t] : [t, i]);
            var s = o(this),
              h = 0;
            if (
              (n(
                s,
                function (s) {
                  (e ? ((e = !1), (i = s)) : (i = t(i, s, h)), h++);
                },
                { IS_RECORD: !0 },
              ),
              e)
            )
              throw new u("Reduce of empty iterator with no initial value");
            return i;
          },
        },
      );
    },
    3579(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(2652),
        a = i(9306),
        o = i(8551),
        l = i(1767),
        h = i(9539),
        c = i(4549)("some", TypeError);
      s(
        { target: "Iterator", proto: !0, real: !0, forced: c },
        {
          some: function (t) {
            o(this);
            try {
              a(t);
            } catch (s) {
              h(this, "throw", s);
            }
            if (c) return n(c, this, t);
            var e = l(this),
              i = 0;
            return r(
              e,
              function (e, s) {
                if (t(e, i++)) return s();
              },
              { IS_RECORD: !0, INTERRUPTED: !0 },
            ).stopped;
          },
        },
      );
    },
    4972(t, e, i) {
      var s = i(6518),
        n = i(9565),
        r = i(8551),
        a = i(1767),
        o = i(4149),
        l = i(9590),
        h = i(9462),
        c = i(9539),
        d = i(4549),
        u = i(6395),
        p = !u && d("take", RangeError),
        g = h(function () {
          var t = this.iterator;
          if (!this.remaining--)
            return ((this.done = !0), c(t, "normal", void 0));
          var e = r(n(this.next, t));
          return (this.done = !!e.done) ? void 0 : e.value;
        });
      s(
        { target: "Iterator", proto: !0, real: !0, forced: u || p },
        {
          take: function (t) {
            var e;
            r(this);
            try {
              e = l(o(+t));
            } catch (i) {
              c(this, "throw", i);
            }
            return p ? n(p, this, e) : new g(a(this), { remaining: e });
          },
        },
      );
    },
    9112(t, e, i) {
      var s = i(6518),
        n = i(3724),
        r = i(4576),
        a = i(7751),
        o = i(9504),
        l = i(9565),
        h = i(4901),
        c = i(34),
        d = i(4376),
        u = i(9297),
        p = i(655),
        g = i(6198),
        m = i(4659),
        f = i(9039),
        b = i(8235),
        v = i(4495),
        y = r.JSON,
        w = r.Number,
        A = r.SyntaxError,
        x = y && y.parse,
        S = a("Object", "keys"),
        E = Object.getOwnPropertyDescriptor,
        C = o("".charAt),
        _ = o("".slice),
        T = o(/./.exec),
        M = o([].push),
        D = /^\d$/,
        P = /^[1-9]$/,
        k = /^[\d-]$/,
        I = /^[\t\n\r ]$/,
        R = function (t, e, i, s) {
          var n,
            r,
            a,
            o,
            h,
            p = t[e],
            m = s && p === s.value,
            f = m && "string" == typeof s.source ? { source: s.source } : {};
          if (c(p)) {
            var b = d(p),
              v = m ? s.nodes : b ? [] : {};
            if (b)
              for (n = v.length, a = g(p), o = 0; o < a; o++)
                B(p, o, R(p, "" + o, i, o < n ? v[o] : void 0));
            else
              for (r = S(p), a = g(r), o = 0; o < a; o++)
                ((h = r[o]), B(p, h, R(p, h, i, u(v, h) ? v[h] : void 0)));
          }
          return l(i, t, e, p, f);
        },
        B = function (t, e, i) {
          if (n) {
            var s = E(t, e);
            if (s && !s.configurable) return;
          }
          void 0 === i ? delete t[e] : m(t, e, i);
        },
        F = function (t, e, i, s) {
          ((this.value = t),
            (this.end = e),
            (this.source = i),
            (this.nodes = s));
        },
        L = function (t, e) {
          ((this.source = t), (this.index = e));
        };
      L.prototype = {
        fork: function (t) {
          return new L(this.source, t);
        },
        parse: function () {
          var t = this.source,
            e = this.skip(I, this.index),
            i = this.fork(e),
            s = C(t, e);
          if (T(k, s)) return i.number();
          switch (s) {
            case "{":
              return i.object();
            case "[":
              return i.array();
            case '"':
              return i.string();
            case "t":
              return i.keyword(!0);
            case "f":
              return i.keyword(!1);
            case "n":
              return i.keyword(null);
          }
          throw new A('Unexpected character: "' + s + '" at: ' + e);
        },
        node: function (t, e, i, s, n) {
          return new F(e, s, t ? null : _(this.source, i, s), n);
        },
        object: function () {
          for (
            var t = this.source, e = this.index + 1, i = !1, s = {}, n = {};
            e < t.length;
          ) {
            if (((e = this.until(['"', "}"], e)), "}" === C(t, e) && !i)) {
              e++;
              break;
            }
            var r = this.fork(e).string(),
              a = r.value;
            ((e = r.end),
              (e = this.until([":"], e) + 1),
              (e = this.skip(I, e)),
              (r = this.fork(e).parse()),
              m(n, a, r),
              m(s, a, r.value),
              (e = this.until([",", "}"], r.end)));
            var o = C(t, e);
            if ("," === o) ((i = !0), e++);
            else if ("}" === o) {
              e++;
              break;
            }
          }
          return this.node(1, s, this.index, e, n);
        },
        array: function () {
          for (
            var t = this.source, e = this.index + 1, i = !1, s = [], n = [];
            e < t.length;
          ) {
            if (((e = this.skip(I, e)), "]" === C(t, e) && !i)) {
              e++;
              break;
            }
            var r = this.fork(e).parse();
            if (
              (M(n, r),
              M(s, r.value),
              (e = this.until([",", "]"], r.end)),
              "," === C(t, e))
            )
              ((i = !0), e++);
            else if ("]" === C(t, e)) {
              e++;
              break;
            }
          }
          return this.node(1, s, this.index, e, n);
        },
        string: function () {
          var t = this.index,
            e = b(this.source, this.index + 1);
          return this.node(0, e.value, t, e.end);
        },
        number: function () {
          var t = this.source,
            e = this.index,
            i = e;
          if (("-" === C(t, i) && i++, "0" === C(t, i))) i++;
          else {
            if (!T(P, C(t, i))) throw new A("Failed to parse number at: " + i);
            i = this.skip(D, i + 1);
          }
          if (
            !("." === C(t, i) && (i = this.skip(D, i + 1)),
            ("e" !== C(t, i) && "E" !== C(t, i)) ||
              (i++,
              ("+" !== C(t, i) && "-" !== C(t, i)) || i++,
              i !== (i = this.skip(D, i))))
          )
            throw new A("Failed to parse number's exponent value at: " + i);
          return this.node(0, w(_(t, e, i)), e, i);
        },
        keyword: function (t) {
          var e = "" + t,
            i = this.index,
            s = i + e.length;
          if (_(this.source, i, s) !== e)
            throw new A("Failed to parse value at: " + i);
          return this.node(0, t, i, s);
        },
        skip: function (t, e) {
          for (var i = this.source; e < i.length && T(t, C(i, e)); e++);
          return e;
        },
        until: function (t, e) {
          e = this.skip(I, e);
          for (var i = C(this.source, e), s = 0; s < t.length; s++)
            if (t[s] === i) return e;
          throw new A('Unexpected character: "' + i + '" at: ' + e);
        },
      };
      var O = f(function () {
          var t,
            e = "9007199254740993";
          return (
            x(e, function (e, i, s) {
              t = s.source;
            }),
            t !== e
          );
        }),
        N =
          v &&
          !f(function () {
            return 1 / x("-0 \t") != -1 / 0;
          });
      s(
        { target: "JSON", stat: !0, forced: O },
        {
          parse: function (t, e) {
            return N && !h(e)
              ? x(t)
              : (function (t, e) {
                  t = p(t);
                  var i = new L(t, 0),
                    s = i.parse(),
                    n = s.value,
                    r = i.skip(I, s.end);
                  if (r < t.length)
                    throw new A(
                      'Unexpected extra character: "' +
                        C(t, r) +
                        '" after the parsed data at: ' +
                        r,
                    );
                  return h(e) ? R({ "": n }, "", e, s) : n;
                })(t, e);
          },
        },
      );
    },
    3110(t, e, i) {
      var s = i(6518),
        n = i(7751),
        r = i(8745),
        a = i(9565),
        o = i(9504),
        l = i(9039),
        h = i(4376),
        c = i(4901),
        d = i(5810),
        u = i(757),
        p = i(2195),
        g = i(655),
        m = i(7680),
        f = i(8235),
        b = i(3392),
        v = i(4495),
        y = i(7819),
        w = String,
        A = n("JSON", "stringify"),
        x = o(/./.exec),
        S = o("".charAt),
        E = o("".charCodeAt),
        C = o("".replace),
        _ = o("".slice),
        T = o([].push),
        M = o((1.1).toString),
        D = /[\uD800-\uDFFF]/g,
        P = /^[\uD800-\uDBFF]$/,
        k = /^[\uDC00-\uDFFF]$/,
        I = b(),
        R = I.length,
        B =
          !v ||
          l(function () {
            var t = n("Symbol")("stringify detection");
            return (
              "[null]" !== A([t]) ||
              "{}" !== A({ a: t }) ||
              "{}" !== A(Object(t))
            );
          }),
        F = l(function () {
          return (
            '"\\udf06\\ud834"' !== A("\udf06\ud834") ||
            '"\\udead"' !== A("\udead")
          );
        }),
        L = B
          ? function (t, e) {
              var i = m(arguments),
                s = N(e);
              if (c(s) || (void 0 !== t && !u(t)))
                return (
                  (i[1] = function (t, e) {
                    if ((c(s) && (e = a(s, this, w(t), e)), !u(e))) return e;
                  }),
                  r(A, null, i)
                );
            }
          : A,
        O = function (t, e, i) {
          var s = S(i, e - 1),
            n = S(i, e + 1);
          return (x(P, t) && !x(k, n)) || (x(k, t) && !x(P, s))
            ? "\\u" + M(E(t, 0), 16)
            : t;
        },
        N = function (t) {
          if (c(t)) return t;
          if (h(t)) {
            for (var e = t.length, i = [], s = 0; s < e; s++) {
              var n = t[s];
              "string" == typeof n
                ? T(i, n)
                : ("number" != typeof n &&
                    "Number" !== p(n) &&
                    "String" !== p(n)) ||
                  T(i, g(n));
            }
            var r = i.length,
              a = !0;
            return function (t, e) {
              if (a) return ((a = !1), e);
              if (h(this)) return e;
              for (var s = 0; s < r; s++) if (i[s] === t) return e;
            };
          }
        };
      A &&
        s(
          { target: "JSON", stat: !0, arity: 3, forced: B || F || !y },
          {
            stringify: function (t, e, i) {
              var s = N(e),
                n = [],
                r = L(
                  t,
                  function (t, e) {
                    var i = c(s) ? a(s, this, w(t), e) : e;
                    return !y && d(i) ? I + (T(n, i.rawJSON) - 1) : i;
                  },
                  i,
                );
              if ("string" != typeof r) return r;
              if ((F && (r = C(r, D, O)), y)) return r;
              for (var o = "", l = r.length, h = 0; h < l; h++) {
                var u = S(r, h);
                if ('"' === u) {
                  var p = f(r, ++h).end - 1,
                    g = _(r, h, p);
                  ((o += _(g, 0, R) === I ? n[_(g, R)] : '"' + g + '"'),
                    (h = p));
                } else o += u;
              }
              return o;
            },
          },
        );
    },
    2731(t, e, i) {
      var s = i(6518),
        n = i(9306),
        r = i(6194),
        a = i(2248),
        o = i(6395),
        l = a.get,
        h = a.has,
        c = a.set;
      s(
        { target: "Map", proto: !0, real: !0, forced: o },
        {
          getOrInsertComputed: function (t, e) {
            if ((r(this), n(e), h(this, t))) return l(this, t);
            0 === t && 1 / t == -1 / 0 && (t = 0);
            var i = e(t);
            return (c(this, t, i), i);
          },
        },
      );
    },
    5367(t, e, i) {
      var s = i(6518),
        n = i(6194),
        r = i(2248),
        a = i(6395),
        o = r.get,
        l = r.has,
        h = r.set;
      s(
        { target: "Map", proto: !0, real: !0, forced: a },
        {
          getOrInsert: function (t, e) {
            return l(n(this), t) ? o(this, t) : (h(this, t, e), e);
          },
        },
      );
    },
    3068(t, e, i) {
      var s = i(6518),
        n = i(9504),
        r = i(2652),
        a = RangeError,
        o = TypeError,
        l = 1 / 0,
        h = Math.abs,
        c = Math.pow,
        d = n([].push),
        u = c(2, 1023),
        p = c(2, 53) - 1,
        g = Number.MAX_VALUE,
        m = c(2, 971),
        f = {},
        b = {},
        v = {},
        y = {},
        w = {},
        A = function (t, e) {
          var i = t + e;
          return { hi: i, lo: e - (i - t) };
        };
      s(
        { target: "Math", stat: !0 },
        {
          sumPrecise: function (t) {
            var e = [],
              i = 0,
              s = y;
            switch (
              (r(t, function (t) {
                if (++i >= p) throw new a("Maximum allowed index exceeded");
                if ("number" != typeof t) throw new o("Value is not a number");
                s !== f &&
                  (t != t
                    ? (s = f)
                    : t === l
                      ? (s = s === b ? f : v)
                      : t === -1 / 0
                        ? (s = s === v ? f : b)
                        : (0 === t && 1 / t !== l) ||
                          (s !== y && s !== w) ||
                          ((s = w), d(e, t)));
              }),
              s)
            ) {
              case f:
                return NaN;
              case b:
                return -1 / 0;
              case v:
                return l;
              case y:
                return -0;
            }
            for (
              var n, c, x, S, E, C, _ = [], T = 0, M = 0;
              M < e.length;
              M++
            ) {
              n = e[M];
              for (var D = 0, P = 0; P < _.length; P++) {
                if (
                  ((c = _[P]),
                  h(n) < h(c) && ((C = n), (n = c), (c = C)),
                  (S = (x = A(n, c)).hi),
                  (E = x.lo),
                  h(S) === l)
                ) {
                  var k = S === l ? 1 : -1;
                  ((T += k),
                    h((n = n - k * u - k * u)) < h(c) &&
                      ((C = n), (n = c), (c = C)),
                    (S = (x = A(n, c)).hi),
                    (E = x.lo));
                }
                (0 !== E && (_[D++] = E), (n = S));
              }
              ((_.length = D), 0 !== n && d(_, n));
            }
            var I = _.length - 1;
            if (((S = 0), (E = 0), 0 !== T)) {
              var R = I >= 0 ? _[I] : 0;
              if ((I--, h(T) > 1 || (T > 0 && R > 0) || (T < 0 && R < 0)))
                return T > 0 ? l : -1 / 0;
              if (
                ((S = (x = A(T * u, R / 2)).hi),
                (E = x.lo),
                (E *= 2),
                h(2 * S) === l)
              )
                return S > 0
                  ? S === u && E === -m / 2 && I >= 0 && _[I] < 0
                    ? g
                    : l
                  : S === -u && E === m / 2 && I >= 0 && _[I] > 0
                    ? -g
                    : -1 / 0;
              (0 !== E && ((_[++I] = E), (E = 0)), (S *= 2));
            }
            for (; I >= 0 && ((S = (x = A(S, _[I--])).hi), 0 === (E = x.lo)); );
            return (
              I >= 0 &&
                ((E < 0 && _[I] < 0) || (E > 0 && _[I] > 0)) &&
                (c = 2 * E) === (n = S + c) - S &&
                (S = n),
              S
            );
          },
        },
      );
    },
    1689(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(8745),
        a = i(7680),
        o = i(6043),
        l = i(9306),
        h = i(1103),
        c = n.Promise,
        d = !1;
      s(
        {
          target: "Promise",
          stat: !0,
          forced:
            !c ||
            !c.try ||
            h(function () {
              c.try(function (t) {
                d = 8 === t;
              }, 8);
            }).error ||
            !d,
        },
        {
          try: function (t) {
            var e = arguments.length > 1 ? a(arguments, 1) : [],
              i = o.f(this),
              s = h(function () {
                return r(l(t), void 0, e);
              });
            return ((s.error ? i.reject : i.resolve)(s.value), i.promise);
          },
        },
      );
    },
    4628(t, e, i) {
      var s = i(6518),
        n = i(6043);
      s(
        { target: "Promise", stat: !0 },
        {
          withResolvers: function () {
            var t = n.f(this);
            return { promise: t.promise, resolve: t.resolve, reject: t.reject };
          },
        },
      );
    },
    7642(t, e, i) {
      var s = i(6518),
        n = i(3440),
        r = i(9039);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced:
            !i(4916)("difference", function (t) {
              return 0 === t.size;
            }) ||
            r(function () {
              var t = {
                  size: 1,
                  has: function () {
                    return !0;
                  },
                  keys: function () {
                    var t = 0;
                    return {
                      next: function () {
                        var i = t++ > 1;
                        return (e.has(1) && e.clear(), { done: i, value: 2 });
                      },
                    };
                  },
                },
                e = new Set([1, 2, 3, 4]);
              return 3 !== e.difference(t).size;
            }),
        },
        { difference: n },
      );
    },
    8004(t, e, i) {
      var s = i(6518),
        n = i(9039),
        r = i(8750);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced:
            !i(4916)("intersection", function (t) {
              return 2 === t.size && t.has(1) && t.has(2);
            }) ||
            n(function () {
              return (
                "3,2" !==
                String(
                  Array.from(new Set([1, 2, 3]).intersection(new Set([3, 2]))),
                )
              );
            }),
        },
        { intersection: r },
      );
    },
    3853(t, e, i) {
      var s = i(6518),
        n = i(4449);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced: !i(4916)("isDisjointFrom", function (t) {
            return !t;
          }),
        },
        { isDisjointFrom: n },
      );
    },
    5876(t, e, i) {
      var s = i(6518),
        n = i(3838);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced: !i(4916)("isSubsetOf", function (t) {
            return t;
          }),
        },
        { isSubsetOf: n },
      );
    },
    2475(t, e, i) {
      var s = i(6518),
        n = i(8527);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced: !i(4916)("isSupersetOf", function (t) {
            return !t;
          }),
        },
        { isSupersetOf: n },
      );
    },
    5024(t, e, i) {
      var s = i(6518),
        n = i(3650),
        r = i(9835);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced: !i(4916)("symmetricDifference") || !r("symmetricDifference"),
        },
        { symmetricDifference: n },
      );
    },
    1698(t, e, i) {
      var s = i(6518),
        n = i(4204),
        r = i(9835);
      s(
        {
          target: "Set",
          proto: !0,
          real: !0,
          forced: !i(4916)("union") || !r("union"),
        },
        { union: n },
      );
    },
    9577(t, e, i) {
      var s = i(4644),
        n = i(1108),
        r = i(6198),
        a = i(1291),
        o = i(5854),
        l = s.aTypedArray,
        h = s.getTypedArrayConstructor,
        c = s.exportTypedArrayMethod,
        d = RangeError,
        u = (function () {
          try {
            new Int8Array(1).with(2, {
              valueOf: function () {
                throw 8;
              },
            });
          } catch (t) {
            return 8 === t;
          }
        })(),
        p =
          u &&
          (function () {
            try {
              new Int8Array(1).with(-0.5, 1);
            } catch (t) {
              return !0;
            }
          })();
      c(
        "with",
        {
          with: function (t, e) {
            var i = l(this),
              s = r(i),
              c = a(t),
              u = c < 0 ? s + c : c,
              p = n(i) ? o(e) : +e;
            if (u >= s || u < 0) throw new d("Incorrect index");
            for (var g = new (h(i))(s), m = 0; m < s; m++)
              g[m] = m === u ? p : i[m];
            return g;
          },
        }.with,
        !u || p,
      );
    },
    5213(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(5370),
        a = i(9143),
        o = n.Uint8Array,
        l =
          !o ||
          !o.fromBase64 ||
          !(function () {
            try {
              return void o.fromBase64("a");
            } catch (t) {}
            try {
              o.fromBase64("", null);
            } catch (t) {
              return !0;
            }
          })();
      o &&
        s(
          { target: "Uint8Array", stat: !0, forced: l },
          {
            fromBase64: function (t) {
              var e = a(
                t,
                arguments.length > 1 ? arguments[1] : void 0,
                null,
                9007199254740991,
              );
              return r(o, e.bytes);
            },
          },
        );
    },
    6632(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(9143),
        a = i(4154),
        o = n.Uint8Array,
        l =
          !o ||
          !o.prototype.setFromBase64 ||
          !(function () {
            var t = new o([255, 255, 255, 255, 255]);
            try {
              return void t.setFromBase64("", null);
            } catch (e) {}
            try {
              return void t.setFromBase64("a");
            } catch (e) {}
            try {
              t.setFromBase64("MjYyZg===");
            } catch (e) {
              return (
                50 === t[0] &&
                54 === t[1] &&
                50 === t[2] &&
                255 === t[3] &&
                255 === t[4]
              );
            }
          })();
      o &&
        s(
          { target: "Uint8Array", proto: !0, forced: l },
          {
            setFromBase64: function (t) {
              a(this);
              var e = r(
                t,
                arguments.length > 1 ? arguments[1] : void 0,
                this,
                this.length,
              );
              return { read: e.read, written: e.written };
            },
          },
        );
    },
    4226(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(3463),
        a = i(4154),
        o = i(5169),
        l = i(2303);
      n.Uint8Array &&
        s(
          {
            target: "Uint8Array",
            proto: !0,
            forced: (function () {
              try {
                var t = new ArrayBuffer(16, { maxByteLength: 1024 });
                new Uint8Array(t).setFromHex("cafed00d");
              } catch (e) {
                return !0;
              }
            })(),
          },
          {
            setFromHex: function (t) {
              (a(this), r(t), o(this.buffer));
              var e = l(t, this).read;
              return { read: e, written: e / 2 };
            },
          },
        );
    },
    9486(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(9504),
        a = i(3972),
        o = i(4154),
        l = i(5169),
        h = i(2804),
        c = i(944),
        d = h.i2c,
        u = h.i2cUrl,
        p = r("".charAt),
        g = n.Uint8Array,
        m =
          !g ||
          !g.prototype.toBase64 ||
          !(function () {
            try {
              new g().toBase64(null);
            } catch (t) {
              return !0;
            }
          })();
      g &&
        s(
          { target: "Uint8Array", proto: !0, forced: m },
          {
            toBase64: function () {
              var t = o(this),
                e = arguments.length ? a(arguments[0]) : void 0,
                i = "base64" === c(e) ? d : u,
                s = !!e && !!e.omitPadding;
              l(this.buffer);
              for (
                var n,
                  r = "",
                  h = 0,
                  g = t.length,
                  m = function (t) {
                    return p(i, (n >> (6 * t)) & 63);
                  };
                h + 2 < g;
                h += 3
              )
                ((n = (t[h] << 16) + (t[h + 1] << 8) + t[h + 2]),
                  (r += m(3) + m(2) + m(1) + m(0)));
              return (
                h + 2 === g
                  ? ((n = (t[h] << 16) + (t[h + 1] << 8)),
                    (r += m(3) + m(2) + m(1) + (s ? "" : "=")))
                  : h + 1 === g &&
                    ((n = t[h] << 16), (r += m(3) + m(2) + (s ? "" : "=="))),
                r
              );
            },
          },
        );
    },
    456(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(9504),
        a = i(4154),
        o = i(5169),
        l = r((1.1).toString),
        h = n.Uint8Array,
        c =
          !h ||
          !h.prototype.toHex ||
          !(function () {
            try {
              return (
                "ffffffffffffffff" ===
                new h([255, 255, 255, 255, 255, 255, 255, 255]).toHex()
              );
            } catch (t) {
              return !1;
            }
          })();
      h &&
        s(
          { target: "Uint8Array", proto: !0, forced: c },
          {
            toHex: function () {
              (a(this), o(this.buffer));
              for (var t = "", e = 0, i = this.length; e < i; e++) {
                var s = l(this[e], 16);
                t += 1 === s.length ? "0" + s : s;
              }
              return t;
            },
          },
        );
    },
    9452(t, e, i) {
      var s = i(6518),
        n = i(9306),
        r = i(6557),
        a = i(4328),
        o = i(4995),
        l = i(6395),
        h = o.get,
        c = o.has,
        d = o.set;
      s(
        {
          target: "WeakMap",
          proto: !0,
          real: !0,
          forced:
            l ||
            !(function () {
              try {
                WeakMap.prototype.getOrInsertComputed &&
                  new WeakMap().getOrInsertComputed(1, function () {
                    throw 1;
                  });
              } catch (t) {
                return t instanceof TypeError;
              }
            })(),
        },
        {
          getOrInsertComputed: function (t, e) {
            if ((r(this), a(t), n(e), c(this, t))) return h(this, t);
            var i = e(t);
            return (d(this, t, i), i);
          },
        },
      );
    },
    8454(t, e, i) {
      var s = i(6518),
        n = i(6557),
        r = i(4995),
        a = i(6395),
        o = r.get,
        l = r.has,
        h = r.set;
      s(
        { target: "WeakMap", proto: !0, real: !0, forced: a },
        {
          getOrInsert: function (t, e) {
            return l(n(this), t) ? o(this, t) : (h(this, t, e), e);
          },
        },
      );
    },
    4979(t, e, i) {
      var s = i(6518),
        n = i(4576),
        r = i(7751),
        a = i(6980),
        o = i(4913).f,
        l = i(9297),
        h = i(679),
        c = i(3167),
        d = i(2603),
        u = i(5002),
        p = i(8574),
        g = i(3724),
        m = i(6395),
        f = "DOMException",
        b = r("Error"),
        v = r(f),
        y = function () {
          h(this, w);
          var t = arguments.length,
            e = d(t < 1 ? void 0 : arguments[0]),
            i = d(t < 2 ? void 0 : arguments[1], "Error"),
            s = new v(e, i),
            n = new b(e);
          return (
            (n.name = f),
            o(s, "stack", a(1, p(n.stack, 1))),
            c(s, this, y),
            s
          );
        },
        w = (y.prototype = v.prototype),
        A = "stack" in new b(f),
        x = "stack" in new v(1, 2),
        S = v && g && Object.getOwnPropertyDescriptor(n, f),
        E = !(!S || (S.writable && S.configurable)),
        C = A && !E && !x;
      s(
        { global: !0, constructor: !0, forced: m || C },
        { DOMException: C ? y : v },
      );
      var _ = r(f),
        T = _.prototype;
      if (T.constructor !== _)
        for (var M in (m || o(T, "constructor", a(1, _)), u))
          if (l(u, M)) {
            var D = u[M],
              P = D.s;
            l(_, P) || o(_, P, a(6, D.c));
          }
    },
    4603(t, e, i) {
      var s = i(6840),
        n = i(9504),
        r = i(655),
        a = i(2812),
        o = URLSearchParams,
        l = o.prototype,
        h = n(l.append),
        c = n(l.delete),
        d = n(l.forEach),
        u = n([].push),
        p = new o("a=1&a=2&b=3");
      (p.delete("a", 1),
        p.delete("b", void 0),
        p + "" != "a=2" &&
          s(
            l,
            "delete",
            function (t) {
              var e = arguments.length,
                i = e < 2 ? void 0 : arguments[1];
              if (e && void 0 === i) return c(this, t);
              var s = [];
              (d(this, function (t, e) {
                u(s, { key: e, value: t });
              }),
                a(e, 1));
              for (
                var n, o = r(t), l = r(i), p = 0, g = 0, m = !1, f = s.length;
                p < f;
              )
                ((n = s[p++]),
                  m || n.key === o ? ((m = !0), c(this, n.key)) : g++);
              for (; g < f; )
                ((n = s[g++]).key === o && n.value === l) ||
                  h(this, n.key, n.value);
            },
            { enumerable: !0, unsafe: !0 },
          ));
    },
    7566(t, e, i) {
      var s = i(6840),
        n = i(9504),
        r = i(655),
        a = i(2812),
        o = URLSearchParams,
        l = o.prototype,
        h = n(l.getAll),
        c = n(l.has),
        d = new o("a=1");
      (!d.has("a", 2) && d.has("a", void 0)) ||
        s(
          l,
          "has",
          function (t) {
            var e = arguments.length,
              i = e < 2 ? void 0 : arguments[1];
            if (e && void 0 === i) return c(this, t);
            var s = h(this, t);
            a(e, 1);
            for (var n = r(i), o = 0; o < s.length; )
              if (s[o++] === n) return !0;
            return !1;
          },
          { enumerable: !0, unsafe: !0 },
        );
    },
    8721(t, e, i) {
      var s = i(3724),
        n = i(9504),
        r = i(2106),
        a = URLSearchParams.prototype,
        o = n(a.forEach);
      s &&
        !("size" in a) &&
        r(a, "size", {
          get: function () {
            var t = 0;
            return (
              o(this, function () {
                t++;
              }),
              t
            );
          },
          configurable: !0,
          enumerable: !0,
        });
    },
    5781(t, e, i) {
      var s = i(6518),
        n = i(7751),
        r = i(2812),
        a = i(655),
        o = i(7416),
        l = n("URL");
      s(
        { target: "URL", stat: !0, forced: !o },
        {
          parse: function (t) {
            var e = r(arguments.length, 1),
              i = a(t),
              s = e < 2 || void 0 === arguments[1] ? void 0 : a(arguments[1]);
            try {
              return new l(i, s);
            } catch (n) {
              return null;
            }
          },
        },
      );
    },
  },
  e = {};
function i(s) {
  var n = e[s];
  if (void 0 !== n) return n.exports;
  var r = (e[s] = { exports: {} });
  return (t[s].call(r.exports, r, r.exports, i), r.exports);
}
((i.d = (t, e) => {
  for (var s in e)
    i.o(e, s) &&
      !i.o(t, s) &&
      Object.defineProperty(t, s, { enumerable: !0, get: e[s] });
}),
  (i.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e)),
  i(4114),
  i(6573),
  i(8100),
  i(7936),
  i(8111),
  i(8237),
  i(5367),
  i(2731),
  i(3068),
  i(9577),
  i(6632),
  i(4226),
  i(9486),
  i(456),
  i(5781));
const s = !(
    "object" != typeof process ||
    process + "" != "[object process]" ||
    process.versions.nw ||
    (process.versions.electron && process.type && "browser" !== process.type)
  ),
  n = [0.001, 0, 0, 0.001, 0, 0],
  r = 1.35,
  a = { DISABLE: 0, ENABLE: 1, ENABLE_FORMS: 2, ENABLE_STORAGE: 3 },
  o = "pdfjs_internal_editor_",
  l = {
    DISABLE: -1,
    NONE: 0,
    FREETEXT: 3,
    HIGHLIGHT: 9,
    STAMP: 13,
    INK: 15,
    POPUP: 16,
    SIGNATURE: 101,
    COMMENT: 102,
  },
  h = {
    RESIZE: 1,
    CREATE: 2,
    FREETEXT_SIZE: 11,
    FREETEXT_COLOR: 12,
    FREETEXT_OPACITY: 13,
    INK_COLOR: 21,
    INK_THICKNESS: 22,
    INK_OPACITY: 23,
    HIGHLIGHT_COLOR: 31,
    HIGHLIGHT_THICKNESS: 32,
    HIGHLIGHT_FREE: 33,
    HIGHLIGHT_SHOW_ALL: 34,
    DRAW_STEP: 41,
  },
  c = {
    PRINT: 4,
    MODIFY_CONTENTS: 8,
    COPY: 16,
    MODIFY_ANNOTATIONS: 32,
    FILL_INTERACTIVE_FORMS: 256,
    COPY_FOR_ACCESSIBILITY: 512,
    ASSEMBLE: 1024,
    PRINT_HIGH_QUALITY: 2048,
  },
  d = { GRAYSCALE_1BPP: 1, RGB_24BPP: 2, RGBA_32BPP: 3 },
  u = {
    TEXT: 1,
    LINK: 2,
    FREETEXT: 3,
    LINE: 4,
    SQUARE: 5,
    CIRCLE: 6,
    POLYGON: 7,
    POLYLINE: 8,
    HIGHLIGHT: 9,
    UNDERLINE: 10,
    SQUIGGLY: 11,
    STRIKEOUT: 12,
    STAMP: 13,
    CARET: 14,
    INK: 15,
    POPUP: 16,
    FILEATTACHMENT: 17,
    SOUND: 18,
    MOVIE: 19,
    WIDGET: 20,
    SCREEN: 21,
    PRINTERMARK: 22,
    TRAPNET: 23,
    WATERMARK: 24,
    THREED: 25,
    REDACT: 26,
  },
  p = { ERRORS: 0, WARNINGS: 1, INFOS: 5 },
  g = {
    dependency: 1,
    setLineWidth: 2,
    setLineCap: 3,
    setLineJoin: 4,
    setMiterLimit: 5,
    setDash: 6,
    setRenderingIntent: 7,
    setFlatness: 8,
    setGState: 9,
    save: 10,
    restore: 11,
    transform: 12,
    moveTo: 13,
    lineTo: 14,
    curveTo: 15,
    curveTo2: 16,
    curveTo3: 17,
    closePath: 18,
    rectangle: 19,
    stroke: 20,
    closeStroke: 21,
    fill: 22,
    eoFill: 23,
    fillStroke: 24,
    eoFillStroke: 25,
    closeFillStroke: 26,
    closeEOFillStroke: 27,
    endPath: 28,
    clip: 29,
    eoClip: 30,
    beginText: 31,
    endText: 32,
    setCharSpacing: 33,
    setWordSpacing: 34,
    setHScale: 35,
    setLeading: 36,
    setFont: 37,
    setTextRenderingMode: 38,
    setTextRise: 39,
    moveText: 40,
    setLeadingMoveText: 41,
    setTextMatrix: 42,
    nextLine: 43,
    showText: 44,
    showSpacedText: 45,
    nextLineShowText: 46,
    nextLineSetSpacingShowText: 47,
    setCharWidth: 48,
    setCharWidthAndBounds: 49,
    setStrokeColorSpace: 50,
    setFillColorSpace: 51,
    setStrokeColor: 52,
    setStrokeColorN: 53,
    setFillColor: 54,
    setFillColorN: 55,
    setStrokeGray: 56,
    setFillGray: 57,
    setStrokeRGBColor: 58,
    setFillRGBColor: 59,
    setStrokeCMYKColor: 60,
    setFillCMYKColor: 61,
    shadingFill: 62,
    beginInlineImage: 63,
    beginImageData: 64,
    endInlineImage: 65,
    paintXObject: 66,
    markPoint: 67,
    markPointProps: 68,
    beginMarkedContent: 69,
    beginMarkedContentProps: 70,
    endMarkedContent: 71,
    beginCompat: 72,
    endCompat: 73,
    paintFormXObjectBegin: 74,
    paintFormXObjectEnd: 75,
    beginGroup: 76,
    endGroup: 77,
    beginAnnotation: 80,
    endAnnotation: 81,
    paintImageMaskXObject: 83,
    paintImageMaskXObjectGroup: 84,
    paintImageXObject: 85,
    paintInlineImageXObject: 86,
    paintInlineImageXObjectGroup: 87,
    paintImageXObjectRepeat: 88,
    paintImageMaskXObjectRepeat: 89,
    paintSolidColorImageMask: 90,
    constructPath: 91,
    setStrokeTransparent: 92,
    setFillTransparent: 93,
    rawFillPath: 94,
  },
  m = { NEED_PASSWORD: 1, INCORRECT_PASSWORD: 2 };
let f = p.WARNINGS;
function b() {
  return f;
}
function v(t) {}
function y(t) {
  throw new Error(t);
}
function w(t, e) {
  t || y(e);
}
function A(t, e = null, i = null) {
  if (!t) return null;
  if (i && "string" == typeof t) {
    if (i.addDefaultProtocol && t.startsWith("www.")) {
      const e = t.match(/\./g);
      e?.length >= 2 && (t = `http://${t}`);
    }
    if (i.tryConvertEncoding)
      try {
        t = decodeURIComponent(escape(t));
      } catch {}
  }
  const s = e ? URL.parse(t, e) : URL.parse(t);
  return (function (t) {
    switch (t?.protocol) {
      case "http:":
      case "https:":
      case "ftp:":
      case "mailto:":
      case "tel:":
        return !0;
      default:
        return !1;
    }
  })(s)
    ? s
    : null;
}
function x(t, e, i = !1) {
  const s = URL.parse(t);
  return s
    ? ((s.hash = e), s.href)
    : i && A(t, "http://example.com")
      ? t.split("#", 1)[0] + "" + (e ? `#${e}` : "")
      : "";
}
function S(t) {
  return t.substring(t.lastIndexOf("/") + 1);
}
function E(t, e, i, s = !1) {
  return (
    Object.defineProperty(t, e, {
      value: i,
      enumerable: !s,
      configurable: !0,
      writable: !1,
    }),
    i
  );
}
const C = (function () {
  function t(t, e) {
    ((this.message = t), (this.name = e));
  }
  return ((t.prototype = new Error()), (t.constructor = t), t);
})();
class _ extends C {
  constructor(t, e) {
    (super(t, "PasswordException"), (this.code = e));
  }
}
class T extends C {
  constructor(t, e) {
    (super(t, "UnknownErrorException"), (this.details = e));
  }
}
class M extends C {
  constructor(t) {
    super(t, "InvalidPDFException");
  }
}
class D extends C {
  constructor(t, e, i) {
    (super(t, "ResponseException"), (this.status = e), (this.missing = i));
  }
}
class P extends C {
  constructor(t) {
    super(t, "FormatError");
  }
}
class k extends C {
  constructor(t) {
    super(t, "AbortException");
  }
}
function I(t) {
  "string" != typeof t && y("Invalid argument for stringToBytes");
  const e = t.length,
    i = new Uint8Array(e);
  for (let s = 0; s < e; ++s) i[s] = 255 & t.charCodeAt(s);
  return i;
}
class R {
  static get isLittleEndian() {
    return E(
      this,
      "isLittleEndian",
      (function () {
        const t = new Uint8Array(4);
        return ((t[0] = 1), 1 === new Uint32Array(t.buffer, 0, 1)[0]);
      })(),
    );
  }
  static get isEvalSupported() {
    return E(
      this,
      "isEvalSupported",
      (function () {
        try {
          return (new Function(""), !0);
        } catch {
          return !1;
        }
      })(),
    );
  }
  static get isOffscreenCanvasSupported() {
    return E(
      this,
      "isOffscreenCanvasSupported",
      "undefined" != typeof OffscreenCanvas,
    );
  }
  static get isImageDecoderSupported() {
    return E(
      this,
      "isImageDecoderSupported",
      "undefined" != typeof ImageDecoder,
    );
  }
  static get isFloat16ArraySupported() {
    return E(
      this,
      "isFloat16ArraySupported",
      "undefined" != typeof Float16Array,
    );
  }
  static get isSanitizerSupported() {
    return E(this, "isSanitizerSupported", "undefined" != typeof Sanitizer);
  }
  static get platform() {
    const { platform: t, userAgent: e } = navigator;
    return E(this, "platform", {
      isAndroid: e.includes("Android"),
      isLinux: t.includes("Linux"),
      isMac: t.includes("Mac"),
      isWindows: t.includes("Win"),
      isFirefox: e.includes("Firefox"),
    });
  }
  static get isCSSRoundSupported() {
    return E(
      this,
      "isCSSRoundSupported",
      globalThis.CSS?.supports?.("width: round(1.5px, 1px)"),
    );
  }
}
const B = Array.from(Array(256).keys(), (t) => t.toString(16).padStart(2, "0"));
class F {
  static makeHexColor(t, e, i) {
    return `#${B[t]}${B[e]}${B[i]}`;
  }
  static domMatrixToTransform(t) {
    return [t.a, t.b, t.c, t.d, t.e, t.f];
  }
  static scaleMinMax(t, e) {
    let i;
    (t[0]
      ? (t[0] < 0 && ((i = e[0]), (e[0] = e[2]), (e[2] = i)),
        (e[0] *= t[0]),
        (e[2] *= t[0]),
        t[3] < 0 && ((i = e[1]), (e[1] = e[3]), (e[3] = i)),
        (e[1] *= t[3]),
        (e[3] *= t[3]))
      : ((i = e[0]),
        (e[0] = e[1]),
        (e[1] = i),
        (i = e[2]),
        (e[2] = e[3]),
        (e[3] = i),
        t[1] < 0 && ((i = e[1]), (e[1] = e[3]), (e[3] = i)),
        (e[1] *= t[1]),
        (e[3] *= t[1]),
        t[2] < 0 && ((i = e[0]), (e[0] = e[2]), (e[2] = i)),
        (e[0] *= t[2]),
        (e[2] *= t[2])),
      (e[0] += t[4]),
      (e[1] += t[5]),
      (e[2] += t[4]),
      (e[3] += t[5]));
  }
  static transform(t, e) {
    return [
      t[0] * e[0] + t[2] * e[1],
      t[1] * e[0] + t[3] * e[1],
      t[0] * e[2] + t[2] * e[3],
      t[1] * e[2] + t[3] * e[3],
      t[0] * e[4] + t[2] * e[5] + t[4],
      t[1] * e[4] + t[3] * e[5] + t[5],
    ];
  }
  static multiplyByDOMMatrix(t, e) {
    return [
      t[0] * e.a + t[2] * e.b,
      t[1] * e.a + t[3] * e.b,
      t[0] * e.c + t[2] * e.d,
      t[1] * e.c + t[3] * e.d,
      t[0] * e.e + t[2] * e.f + t[4],
      t[1] * e.e + t[3] * e.f + t[5],
    ];
  }
  static applyTransform(t, e, i = 0) {
    const s = t[i],
      n = t[i + 1];
    ((t[i] = s * e[0] + n * e[2] + e[4]),
      (t[i + 1] = s * e[1] + n * e[3] + e[5]));
  }
  static applyTransformToBezier(t, e, i = 0) {
    const s = e[0],
      n = e[1],
      r = e[2],
      a = e[3],
      o = e[4],
      l = e[5];
    for (let h = 0; h < 6; h += 2) {
      const e = t[i + h],
        c = t[i + h + 1];
      ((t[i + h] = e * s + c * r + o), (t[i + h + 1] = e * n + c * a + l));
    }
  }
  static applyInverseTransform(t, e) {
    const i = t[0],
      s = t[1],
      n = e[0] * e[3] - e[1] * e[2];
    ((t[0] = (i * e[3] - s * e[2] + e[2] * e[5] - e[4] * e[3]) / n),
      (t[1] = (-i * e[1] + s * e[0] + e[4] * e[1] - e[5] * e[0]) / n));
  }
  static axialAlignedBoundingBox(t, e, i) {
    const s = e[0],
      n = e[1],
      r = e[2],
      a = e[3],
      o = e[4],
      l = e[5],
      h = t[0],
      c = t[1],
      d = t[2],
      u = t[3];
    let p = s * h + o,
      g = p,
      m = s * d + o,
      f = m,
      b = a * c + l,
      v = b,
      y = a * u + l,
      w = y;
    if (0 !== n || 0 !== r) {
      const t = n * h,
        e = n * d,
        i = r * c,
        s = r * u;
      ((p += i),
        (f += i),
        (m += s),
        (g += s),
        (b += t),
        (w += t),
        (y += e),
        (v += e));
    }
    ((i[0] = Math.min(i[0], p, m, g, f)),
      (i[1] = Math.min(i[1], b, y, v, w)),
      (i[2] = Math.max(i[2], p, m, g, f)),
      (i[3] = Math.max(i[3], b, y, v, w)));
  }
  static inverseTransform(t) {
    const e = t[0] * t[3] - t[1] * t[2];
    return [
      t[3] / e,
      -t[1] / e,
      -t[2] / e,
      t[0] / e,
      (t[2] * t[5] - t[4] * t[3]) / e,
      (t[4] * t[1] - t[5] * t[0]) / e,
    ];
  }
  static singularValueDecompose2dScale(t, e) {
    const i = t[0],
      s = t[1],
      n = t[2],
      r = t[3],
      a = i ** 2 + s ** 2,
      o = i * n + s * r,
      l = n ** 2 + r ** 2,
      h = (a + l) / 2,
      c = Math.sqrt(h ** 2 - (a * l - o ** 2));
    ((e[0] = Math.sqrt(h + c || 1)), (e[1] = Math.sqrt(h - c || 1)));
  }
  static normalizeRect(t) {
    const e = t.slice(0);
    return (
      t[0] > t[2] && ((e[0] = t[2]), (e[2] = t[0])),
      t[1] > t[3] && ((e[1] = t[3]), (e[3] = t[1])),
      e
    );
  }
  static intersect(t, e) {
    const i = Math.max(Math.min(t[0], t[2]), Math.min(e[0], e[2])),
      s = Math.min(Math.max(t[0], t[2]), Math.max(e[0], e[2]));
    if (i > s) return null;
    const n = Math.max(Math.min(t[1], t[3]), Math.min(e[1], e[3])),
      r = Math.min(Math.max(t[1], t[3]), Math.max(e[1], e[3]));
    return n > r ? null : [i, n, s, r];
  }
  static pointBoundingBox(t, e, i) {
    ((i[0] = Math.min(i[0], t)),
      (i[1] = Math.min(i[1], e)),
      (i[2] = Math.max(i[2], t)),
      (i[3] = Math.max(i[3], e)));
  }
  static rectBoundingBox(t, e, i, s, n) {
    ((n[0] = Math.min(n[0], t, i)),
      (n[1] = Math.min(n[1], e, s)),
      (n[2] = Math.max(n[2], t, i)),
      (n[3] = Math.max(n[3], e, s)));
  }
  static #t(t, e, i, s, n, r, a, o, l, h) {
    if (l <= 0 || l >= 1) return;
    const c = 1 - l,
      d = l * l,
      u = d * l,
      p = c * (c * (c * t + 3 * l * e) + 3 * d * i) + u * s,
      g = c * (c * (c * n + 3 * l * r) + 3 * d * a) + u * o;
    ((h[0] = Math.min(h[0], p)),
      (h[1] = Math.min(h[1], g)),
      (h[2] = Math.max(h[2], p)),
      (h[3] = Math.max(h[3], g)));
  }
  static #e(t, e, i, s, n, r, a, o, l, h, c, d) {
    if (Math.abs(l) < 1e-12)
      return void (
        Math.abs(h) >= 1e-12 && this.#t(t, e, i, s, n, r, a, o, -c / h, d)
      );
    const u = h ** 2 - 4 * c * l;
    if (u < 0) return;
    const p = Math.sqrt(u),
      g = 2 * l;
    (this.#t(t, e, i, s, n, r, a, o, (-h + p) / g, d),
      this.#t(t, e, i, s, n, r, a, o, (-h - p) / g, d));
  }
  static bezierBoundingBox(t, e, i, s, n, r, a, o, l) {
    ((l[0] = Math.min(l[0], t, a)),
      (l[1] = Math.min(l[1], e, o)),
      (l[2] = Math.max(l[2], t, a)),
      (l[3] = Math.max(l[3], e, o)),
      this.#e(
        t,
        i,
        n,
        a,
        e,
        s,
        r,
        o,
        3 * (3 * (i - n) - t + a),
        6 * (t - 2 * i + n),
        3 * (i - t),
        l,
      ),
      this.#e(
        t,
        i,
        n,
        a,
        e,
        s,
        r,
        o,
        3 * (3 * (s - r) - e + o),
        6 * (e - 2 * s + r),
        3 * (s - e),
        l,
      ));
  }
}
let L = null,
  O = null;
function N(t) {
  return (
    L ||
      ((L =
        /([\u00a0\u00b5\u037e\u0eb3\u2000-\u200a\u202f\u2126\ufb00-\ufb04\ufb06\ufb20-\ufb36\ufb38-\ufb3c\ufb3e\ufb40-\ufb41\ufb43-\ufb44\ufb46-\ufba1\ufba4-\ufba9\ufbae-\ufbb1\ufbd3-\ufbdc\ufbde-\ufbe7\ufbea-\ufbf8\ufbfc-\ufbfd\ufc00-\ufc5d\ufc64-\ufcf1\ufcf5-\ufd3d\ufd88\ufdf4\ufdfa-\ufdfb\ufe71\ufe77\ufe79\ufe7b\ufe7d]+)|(\ufb05+)/gu),
      (O = new Map([["ﬅ", "ſt"]]))),
    t.replaceAll(L, (t, e, i) => (e ? e.normalize("NFKC") : O.get(i)))
  );
}
function U() {
  if ("function" == typeof crypto.randomUUID) return crypto.randomUUID();
  const t = new Uint8Array(32);
  return (
    crypto.getRandomValues(t),
    (function (t) {
      ("object" == typeof t && void 0 !== t?.length) ||
        y("Invalid argument for bytesToString");
      const e = t.length,
        i = 8192;
      if (e < i) return String.fromCharCode.apply(null, t);
      const s = [];
      for (let n = 0; n < e; n += i) {
        const r = Math.min(n + i, e),
          a = t.subarray(n, r);
        s.push(String.fromCharCode.apply(null, a));
      }
      return s.join("");
    })(t)
  );
}
const z = "pdfjs_internal_id_",
  H = () => [],
  j = () => new Map(),
  G = () => Object.create(null);
function V(t, e, i) {
  return Math.min(Math.max(t, e), i);
}
("function" != typeof Response.prototype.bytes &&
  (Response.prototype.bytes = async function () {
    return new Uint8Array(await this.arrayBuffer());
  }),
  "function" != typeof AbortSignal.any &&
    (AbortSignal.any = function (t) {
      const e = new AbortController(),
        { signal: i } = e;
      for (const s of t) if (s.aborted) return (e.abort(s.reason), i);
      for (const s of t)
        s.addEventListener(
          "abort",
          () => {
            e.abort(s.reason);
          },
          { signal: i },
        );
      return i;
    }),
  i(1148),
  i(1701),
  i(4603),
  i(7566),
  i(8721));
class W {
  static textContent(t) {
    const e = [],
      i = { items: e, styles: Object.create(null) };
    return (
      (function t(i) {
        if (!i) return;
        let s = null;
        const n = i.name;
        if ("#text" === n) s = i.value;
        else {
          if (!W.shouldBuildText(n)) return;
          i?.attributes?.textContent
            ? (s = i.attributes.textContent)
            : i.value && (s = i.value);
        }
        if ((null !== s && e.push({ str: s }), i.children))
          for (const e of i.children) t(e);
      })(t),
      i
    );
  }
  static shouldBuildText(t) {
    return !(
      "textarea" === t ||
      "input" === t ||
      "option" === t ||
      "select" === t
    );
  }
}
class $ {
  static setupStorage(t, e, i, s, n) {
    const r = s.getValue(e, { value: null });
    switch (i.name) {
      case "textarea":
        if ((null !== r.value && (t.textContent = r.value), "print" === n))
          break;
        t.addEventListener("input", (t) => {
          s.setValue(e, { value: t.target.value });
        });
        break;
      case "input":
        if ("radio" === i.attributes.type || "checkbox" === i.attributes.type) {
          if (
            (r.value === i.attributes.xfaOn
              ? t.setAttribute("checked", !0)
              : r.value === i.attributes.xfaOff && t.removeAttribute("checked"),
            "print" === n)
          )
            break;
          t.addEventListener("change", (t) => {
            s.setValue(e, {
              value: t.target.checked
                ? t.target.getAttribute("xfaOn")
                : t.target.getAttribute("xfaOff"),
            });
          });
        } else {
          if (
            (null !== r.value && t.setAttribute("value", r.value),
            "print" === n)
          )
            break;
          t.addEventListener("input", (t) => {
            s.setValue(e, { value: t.target.value });
          });
        }
        break;
      case "select":
        if (null !== r.value) {
          t.setAttribute("value", r.value);
          for (const t of i.children)
            t.attributes.value === r.value
              ? (t.attributes.selected = !0)
              : t.attributes.hasOwnProperty("selected") &&
                delete t.attributes.selected;
        }
        t.addEventListener("input", (t) => {
          const i = t.target.options,
            n = -1 === i.selectedIndex ? "" : i[i.selectedIndex].value;
          s.setValue(e, { value: n });
        });
    }
  }
  static setAttributes({
    html: t,
    element: e,
    storage: i = null,
    intent: s,
    linkService: n,
  }) {
    const { attributes: r } = e,
      a = t instanceof HTMLAnchorElement;
    "radio" === r.type && (r.name = `${r.name}-${s}`);
    for (const [o, l] of Object.entries(r))
      if (null != l)
        switch (o) {
          case "class":
            l.length && t.setAttribute(o, l.join(" "));
            break;
          case "dataId":
            break;
          case "id":
            t.setAttribute("data-element-id", l);
            break;
          case "style":
            Object.assign(t.style, l);
            break;
          case "textContent":
            t.textContent = l;
            break;
          default:
            (!a || ("href" !== o && "newWindow" !== o)) && t.setAttribute(o, l);
        }
    (a && n.addLinkAttributes(t, r.href, r.newWindow),
      i && r.dataId && this.setupStorage(t, r.dataId, e, i));
  }
  static render(t) {
    const e = t.annotationStorage,
      i = t.linkService,
      s = t.xfaHtml,
      n = t.intent || "display",
      r = document.createElement(s.name);
    s.attributes &&
      this.setAttributes({ html: r, element: s, intent: n, linkService: i });
    const a = "richText" !== n,
      o = t.div;
    if ((o.append(r), t.viewport)) {
      const e = `matrix(${t.viewport.transform.join(",")})`;
      o.style.transform = e;
    }
    a && o.setAttribute("class", "xfaLayer xfaFont");
    const l = [];
    if (0 === s.children.length) {
      if (s.value) {
        const t = document.createTextNode(s.value);
        (r.append(t), a && W.shouldBuildText(s.name) && l.push(t));
      }
      return { textDivs: l };
    }
    const h = [[s, -1, r]];
    for (; h.length > 0; ) {
      const [t, s, r] = h.at(-1);
      if (s + 1 === t.children.length) {
        h.pop();
        continue;
      }
      const o = t.children[++h.at(-1)[1]];
      if (null === o) continue;
      const { name: c } = o;
      if ("#text" === c) {
        const t = document.createTextNode(o.value);
        (l.push(t), r.append(t));
        continue;
      }
      const d = o?.attributes?.xmlns
        ? document.createElementNS(o.attributes.xmlns, c)
        : document.createElement(c);
      if (
        (r.append(d),
        o.attributes &&
          this.setAttributes({
            html: d,
            element: o,
            storage: e,
            intent: n,
            linkService: i,
          }),
        o.children?.length > 0)
      )
        h.push([o, -1, d]);
      else if (o.value) {
        const t = document.createTextNode(o.value);
        (a && W.shouldBuildText(c) && l.push(t), d.append(t));
      }
    }
    for (const c of o.querySelectorAll(
      ".xfaNonInteractive input, .xfaNonInteractive textarea",
    ))
      c.setAttribute("readOnly", !0);
    return { textDivs: l };
  }
  static update(t) {
    const e = `matrix(${t.viewport.transform.join(",")})`;
    ((t.div.style.transform = e), (t.div.hidden = !1));
  }
}
const X = "http://www.w3.org/2000/svg";
class q {
  static CSS = 96;
  static PDF = 72;
  static PDF_TO_CSS_UNITS = this.CSS / this.PDF;
}
async function K(t, e = "text") {
  if (st(t, document.baseURI)) {
    const i = await fetch(t);
    if (!i.ok) throw new Error(i.statusText);
    switch (e) {
      case "blob":
        return i.blob();
      case "bytes":
        return i.bytes();
      case "json":
        return i.json();
    }
    return i.text();
  }
  return new Promise((i, s) => {
    const n = new XMLHttpRequest();
    (n.open("GET", t, !0),
      (n.responseType = "bytes" === e ? "arraybuffer" : e),
      (n.onreadystatechange = () => {
        if (n.readyState === XMLHttpRequest.DONE)
          if (200 !== n.status && 0 !== n.status) s(new Error(n.statusText));
          else {
            switch (e) {
              case "bytes":
                return void i(new Uint8Array(n.response));
              case "blob":
              case "json":
                return void i(n.response);
            }
            i(n.responseText);
          }
      }),
      n.send(null));
  });
}
class Y {
  constructor({
    viewBox: t,
    userUnit: e,
    scale: i,
    rotation: s,
    offsetX: n = 0,
    offsetY: r = 0,
    dontFlip: a = !1,
  }) {
    ((this.viewBox = t),
      (this.userUnit = e),
      (this.scale = i),
      (this.rotation = s),
      (this.offsetX = n),
      (this.offsetY = r),
      (i *= e));
    const o = (t[2] + t[0]) / 2,
      l = (t[3] + t[1]) / 2;
    let h, c, d, u, p, g, m, f;
    switch (((s %= 360) < 0 && (s += 360), s)) {
      case 180:
        ((h = -1), (c = 0), (d = 0), (u = 1));
        break;
      case 90:
        ((h = 0), (c = 1), (d = 1), (u = 0));
        break;
      case 270:
        ((h = 0), (c = -1), (d = -1), (u = 0));
        break;
      case 0:
        ((h = 1), (c = 0), (d = 0), (u = -1));
        break;
      default:
        throw new Error(
          "PageViewport: Invalid rotation, must be a multiple of 90 degrees.",
        );
    }
    (a && ((d = -d), (u = -u)),
      0 === h
        ? ((p = Math.abs(l - t[1]) * i + n),
          (g = Math.abs(o - t[0]) * i + r),
          (m = (t[3] - t[1]) * i),
          (f = (t[2] - t[0]) * i))
        : ((p = Math.abs(o - t[0]) * i + n),
          (g = Math.abs(l - t[1]) * i + r),
          (m = (t[2] - t[0]) * i),
          (f = (t[3] - t[1]) * i)),
      (this.transform = [
        h * i,
        c * i,
        d * i,
        u * i,
        p - h * i * o - d * i * l,
        g - c * i * o - u * i * l,
      ]),
      (this.width = m),
      (this.height = f));
  }
  get rawDims() {
    const t = this.viewBox;
    return E(this, "rawDims", {
      pageWidth: t[2] - t[0],
      pageHeight: t[3] - t[1],
      pageX: t[0],
      pageY: t[1],
    });
  }
  clone({
    scale: t = this.scale,
    rotation: e = this.rotation,
    offsetX: i = this.offsetX,
    offsetY: s = this.offsetY,
    dontFlip: n = !1,
  } = {}) {
    return new Y({
      viewBox: this.viewBox.slice(),
      userUnit: this.userUnit,
      scale: t,
      rotation: e,
      offsetX: i,
      offsetY: s,
      dontFlip: n,
    });
  }
  convertToViewportPoint(t, e) {
    const i = [t, e];
    return (F.applyTransform(i, this.transform), i);
  }
  convertToViewportRectangle(t) {
    const e = [t[0], t[1]];
    F.applyTransform(e, this.transform);
    const i = [t[2], t[3]];
    return (F.applyTransform(i, this.transform), [e[0], e[1], i[0], i[1]]);
  }
  convertToPdfPoint(t, e) {
    const i = [t, e];
    return (F.applyInverseTransform(i, this.transform), i);
  }
}
class J extends C {
  constructor(t, e = 0) {
    (super(t, "RenderingCancelledException"), (this.extraDelay = e));
  }
}
function Q(t) {
  const e = t.length;
  let i = 0;
  for (; i < e && "" === t[i].trim(); ) i++;
  return "data:" === t.substring(i, i + 5).toLowerCase();
}
function Z(t) {
  return "string" == typeof t && /\.pdf$/i.test(t);
}
function tt(t) {
  return (([t] = t.split(/[#?]/, 1)), S(t));
}
function et(t, e = "document.pdf") {
  if ("string" != typeof t) return e;
  if (Q(t)) return e;
  const i = ((t) => {
    try {
      return new URL(t);
    } catch {
      try {
        return new URL(decodeURIComponent(t));
      } catch {
        try {
          return new URL(t, "https://foo.bar");
        } catch {
          try {
            return new URL(decodeURIComponent(t), "https://foo.bar");
          } catch {
            return null;
          }
        }
      }
    }
  })(t);
  if (!i) return e;
  const s = (t) => {
      try {
        let e = decodeURIComponent(t);
        return e.includes("/") && ((e = S(e)), /^\.pdf$/i.test(e)) ? t : e;
      } catch {
        return t;
      }
    },
    n = /\.pdf$/i,
    r = S(i.pathname);
  if (n.test(r)) return s(r);
  if (i.searchParams.size > 0) {
    const t = (t) => [...t].findLast((t) => n.test(t)),
      e = t(i.searchParams.values()) ?? t(i.searchParams.keys());
    if (e) return s(e);
  }
  if (i.hash) {
    const t = /[^/?#=]+\.pdf\b(?!.*\.pdf\b)/i.exec(i.hash);
    if (t) return s(t[0]);
  }
  return e;
}
class it {
  started = Object.create(null);
  times = [];
  time(t) {
    (this.started, (this.started[t] = Date.now()));
  }
  timeEnd(t) {
    (this.started,
      this.times.push({ name: t, start: this.started[t], end: Date.now() }),
      delete this.started[t]);
  }
  toString() {
    const t = [];
    let e = 0;
    for (const { name: i } of this.times) e = Math.max(i.length, e);
    for (const { name: i, start: s, end: n } of this.times)
      t.push(`${i.padEnd(e)} ${n - s}ms\n`);
    return t.join("");
  }
}
function st(t, e) {
  const i = e ? URL.parse(t, e) : URL.parse(t);
  return /https?:/.test(i?.protocol ?? "");
}
function nt(t) {
  t.preventDefault();
}
function rt(t) {
  (t.preventDefault(), t.stopPropagation());
}
class at {
  static #i;
  static toDateObject(t) {
    if (t instanceof Date) return t;
    if (!t || "string" != typeof t) return null;
    this.#i ||= new RegExp(
      "^D:(\\d{4})(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?(\\d{2})?([Z|+|-])?(\\d{2})?'?(\\d{2})?'?",
    );
    const e = this.#i.exec(t);
    if (!e) return null;
    const i = parseInt(e[1], 10);
    let s = parseInt(e[2], 10);
    s = s >= 1 && s <= 12 ? s - 1 : 0;
    let n = parseInt(e[3], 10);
    n = n >= 1 && n <= 31 ? n : 1;
    let r = parseInt(e[4], 10);
    r = r >= 0 && r <= 23 ? r : 0;
    let a = parseInt(e[5], 10);
    a = a >= 0 && a <= 59 ? a : 0;
    let o = parseInt(e[6], 10);
    o = o >= 0 && o <= 59 ? o : 0;
    const l = e[7] || "Z";
    let h = parseInt(e[8], 10);
    h = h >= 0 && h <= 23 ? h : 0;
    let c = parseInt(e[9], 10) || 0;
    return (
      (c = c >= 0 && c <= 59 ? c : 0),
      "-" === l ? ((r += h), (a += c)) : "+" === l && ((r -= h), (a -= c)),
      new Date(Date.UTC(i, s, n, r, a, o))
    );
  }
}
function ot(t, { scale: e = 1, rotation: i = 0 }) {
  const { width: s, height: n } = t.attributes.style,
    r = [0, 0, parseInt(s), parseInt(n)];
  return new Y({ viewBox: r, userUnit: 1, scale: e, rotation: i });
}
function lt(t) {
  if (t.startsWith("#")) {
    const e = parseInt(t.slice(1), 16);
    return [(16711680 & e) >> 16, (65280 & e) >> 8, 255 & e];
  }
  return t.startsWith("rgb(")
    ? t
        .slice(4, -1)
        .split(",")
        .map((t) => parseInt(t))
    : t.startsWith("rgba(")
      ? t
          .slice(5, -1)
          .split(",")
          .map((t) => parseInt(t))
          .slice(0, 3)
      : [0, 0, 0];
}
function ht(t) {
  const { a: e, b: i, c: s, d: n, e: r, f: a } = t.getTransform();
  return [e, i, s, n, r, a];
}
function ct(t) {
  const { a: e, b: i, c: s, d: n, e: r, f: a } = t.getTransform().invertSelf();
  return [e, i, s, n, r, a];
}
function dt(t, e, i = !1, s = !0) {
  if (e instanceof Y) {
    const { pageWidth: s, pageHeight: n } = e.rawDims,
      { style: r } = t,
      a = R.isCSSRoundSupported,
      o = `var(--total-scale-factor) * ${s}px`,
      l = `var(--total-scale-factor) * ${n}px`,
      h = a ? `round(down, ${o}, var(--scale-round-x))` : `calc(${o})`,
      c = a ? `round(down, ${l}, var(--scale-round-y))` : `calc(${l})`;
    i && e.rotation % 180 != 0
      ? ((r.width = c), (r.height = h))
      : ((r.width = h), (r.height = c));
  }
  s && t.setAttribute("data-main-rotation", e.rotation);
}
class ut {
  constructor() {
    const { pixelRatio: t } = ut;
    ((this.sx = t), (this.sy = t));
  }
  get scaled() {
    return 1 !== this.sx || 1 !== this.sy;
  }
  get symmetric() {
    return this.sx === this.sy;
  }
  limitCanvas(t, e, i, s, n = -1) {
    let r = 1 / 0,
      a = 1 / 0,
      o = 1 / 0;
    ((i = ut.capPixels(i, n)) > 0 && (r = Math.sqrt(i / (t * e))),
      -1 !== s && ((a = s / t), (o = s / e)));
    const l = Math.min(r, a, o);
    return (this.sx > l || this.sy > l) && ((this.sx = l), (this.sy = l), !0);
  }
  static get pixelRatio() {
    return globalThis.devicePixelRatio || 1;
  }
  static capPixels(t, e) {
    if (e >= 0) {
      const i = Math.ceil(
        window.screen.availWidth *
          window.screen.availHeight *
          this.pixelRatio ** 2 *
          (1 + e / 100),
      );
      return t > 0 ? Math.min(t, i) : i;
    }
    return t;
  }
}
const pt = [
  "image/apng",
  "image/avif",
  "image/bmp",
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/svg+xml",
  "image/webp",
  "image/x-icon",
];
class gt {
  static get isDarkMode() {
    return E(
      this,
      "isDarkMode",
      !!window?.matchMedia?.("(prefers-color-scheme: dark)").matches,
    );
  }
}
class mt {
  static get commentForegroundColor() {
    const t = document.createElement("span");
    t.classList.add("comment", "sidebar");
    const { style: e } = t;
    ((e.width = e.height = "0"),
      (e.display = "none"),
      (e.color = "var(--comment-fg-color)"),
      document.body.append(t));
    const { color: i } = window.getComputedStyle(t);
    return (t.remove(), E(this, "commentForegroundColor", lt(i)));
  }
}
function ft(t, e, i, s) {
  const n = 255 * (1 - (s = V(s ?? 1, 0, 1)));
  return [
    (t = Math.round(t * s + n)),
    (e = Math.round(e * s + n)),
    (i = Math.round(i * s + n)),
  ];
}
function bt(t, e) {
  const i = t[0] / 255,
    s = t[1] / 255,
    n = t[2] / 255,
    r = Math.max(i, s, n),
    a = Math.min(i, s, n),
    o = (r + a) / 2;
  if (r === a) e[0] = e[1] = 0;
  else {
    const t = r - a;
    switch (((e[1] = o < 0.5 ? t / (r + a) : t / (2 - r - a)), r)) {
      case i:
        e[0] = 60 * ((s - n) / t + (s < n ? 6 : 0));
        break;
      case s:
        e[0] = 60 * ((n - i) / t + 2);
        break;
      case n:
        e[0] = 60 * ((i - s) / t + 4);
    }
  }
  e[2] = o;
}
function vt(t, e) {
  const i = t[0],
    s = t[1],
    n = t[2],
    r = (1 - Math.abs(2 * n - 1)) * s,
    a = r * (1 - Math.abs(((i / 60) % 2) - 1)),
    o = n - r / 2;
  switch (Math.floor(i / 60)) {
    case 0:
      ((e[0] = r + o), (e[1] = a + o), (e[2] = o));
      break;
    case 1:
      ((e[0] = a + o), (e[1] = r + o), (e[2] = o));
      break;
    case 2:
      ((e[0] = o), (e[1] = r + o), (e[2] = a + o));
      break;
    case 3:
      ((e[0] = o), (e[1] = a + o), (e[2] = r + o));
      break;
    case 4:
      ((e[0] = a + o), (e[1] = o), (e[2] = r + o));
      break;
    case 5:
    case 6:
      ((e[0] = r + o), (e[1] = o), (e[2] = a + o));
  }
}
function yt(t) {
  return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
}
function wt(t, e, i) {
  (vt(t, i), i.map(yt));
  const s = 0.2126 * i[0] + 0.7152 * i[1] + 0.0722 * i[2];
  (vt(e, i), i.map(yt));
  const n = 0.2126 * i[0] + 0.7152 * i[1] + 0.0722 * i[2];
  return s > n ? (s + 0.05) / (n + 0.05) : (n + 0.05) / (s + 0.05);
}
const At = new Map();
function xt(t, e) {
  const i =
    t[0] +
    256 * t[1] +
    65536 * t[2] +
    16777216 * e[0] +
    4294967296 * e[1] +
    1099511627776 * e[2];
  let s = At.get(i);
  if (s) return s;
  const n = new Float32Array(9),
    r = n.subarray(0, 3),
    a = n.subarray(3, 6);
  bt(t, a);
  const o = n.subarray(6, 9);
  bt(e, o);
  const l = o[2] < 0.5,
    h = l ? 12 : 4.5;
  if (
    ((a[2] = l ? Math.sqrt(a[2]) : 1 - Math.sqrt(1 - a[2])), wt(a, o, r) < h)
  ) {
    let t, e;
    l ? ((t = a[2]), (e = 1)) : ((t = 0), (e = a[2]));
    const i = 0.005;
    for (; e - t > i; ) {
      const i = (a[2] = (t + e) / 2);
      l === wt(a, o, r) < h ? (t = i) : (e = i);
    }
    a[2] = l ? e : t;
  }
  return (
    vt(a, r),
    (s = F.makeHexColor(
      Math.round(255 * r[0]),
      Math.round(255 * r[1]),
      Math.round(255 * r[2]),
    )),
    At.set(i, s),
    s
  );
}
function St({ html: t, dir: e, className: i }, s) {
  const n = document.createDocumentFragment();
  if ("string" == typeof t) {
    const i = document.createElement("p");
    i.dir = e || "auto";
    const s = t.split(/(?:\r\n?|\n)/);
    for (let t = 0, e = s.length; t < e; ++t) {
      const n = s[t];
      (i.append(document.createTextNode(n)),
        t < e - 1 && i.append(document.createElement("br")));
    }
    n.append(i);
  } else $.render({ xfaHtml: t, div: n, intent: "richText" });
  (n.firstElementChild.classList.add("richText", i), s.append(n));
}
function Et(t) {
  const e = new Path2D();
  if (!t) return e;
  for (let i = 0, s = t.length; i < s; )
    switch (t[i++]) {
      case 0:
        e.moveTo(t[i++], t[i++]);
        break;
      case 1:
        e.lineTo(t[i++], t[i++]);
        break;
      case 2:
        e.bezierCurveTo(t[i++], t[i++], t[i++], t[i++], t[i++], t[i++]);
        break;
      case 3:
        e.quadraticCurveTo(t[i++], t[i++], t[i++], t[i++]);
        break;
      case 4:
        e.closePath();
        break;
      default:
        v(t[i - 1]);
    }
  return e;
}
class Ct {
  #s = null;
  #n = null;
  #r = null;
  #a = 0;
  #o = [];
  #l = null;
  #h = null;
  get pagesNumber() {
    return this.#a;
  }
  set pagesNumber(t) {
    this.#a !== t && ((this.#a = t), this.#c());
  }
  #c() {
    ((this.#n = null), (this.#s = null));
  }
  addListener(t) {
    this.#o.push(t);
  }
  removeListener(t) {
    const e = this.#o.indexOf(t);
    e >= 0 && this.#o.splice(e, 1);
  }
  #d(t) {
    for (const e of this.#o) e(t);
  }
  #u(t) {
    if (this.#n) return;
    const e = this.#a,
      i = (this.#n = new Uint32Array(e));
    this.#r = new Int32Array(i);
    const s = (this.#s = new Map());
    if (t) for (let n = 1; n <= e; n++) ((i[n - 1] = n), s.set(n, [n]));
  }
  #p() {
    const t = this.#s,
      e = this.#n;
    t.clear();
    for (let i = 0, s = this.#a; i < s; i++) {
      const s = e[i],
        n = t.get(s);
      n ? n.push(i + 1) : t.set(s, [i + 1]);
    }
  }
  movePages(t, e, i) {
    this.#u(!0);
    const s = this.#n,
      n = this.#s,
      r = e.length,
      a = new Uint32Array(r);
    let o = 0;
    for (let d = 0; d < r; d++) {
      const t = e[d] - 1;
      ((a[d] = s[t]), t < i && (o += 1));
    }
    const l = this.#a;
    let h = i - o;
    const c = l - r;
    h = V(h, 0, c);
    for (let d = 0, u = 0; d < l; d++) t.has(d + 1) || (s[u++] = s[d]);
    (s.copyWithin(h + r, h, c),
      s.set(a, h),
      this.#g(n, null),
      this.#p(),
      this.#d({ type: "move" }),
      s.every((t, e) => t === e + 1) && this.#c());
  }
  deletePages(t) {
    this.#u(!0);
    const e = this.#n,
      i = this.#s;
    ((this.pagesNumber -= t.length), this.#u(!1));
    const s = this.#n;
    let n = 0,
      r = 0;
    for (const a of t) {
      const t = a - 1;
      (t !== n && (s.set(e.subarray(n, t), r), (r += t - n)), (n = t + 1));
    }
    (n < e.length && s.set(e.subarray(n), r),
      this.#g(i, null),
      this.#p(),
      this.#d({ type: "delete", pageNumbers: t }));
  }
  copyPages(t) {
    (this.#u(!0),
      (this.#h = t),
      (this.#l = t.map((t) => this.#n[t - 1])),
      this.#d({ type: "copy", pageNumbers: t }));
  }
  pastePages(t) {
    this.#u(!0);
    const e = this.#n,
      i = this.#s,
      s = this.#h,
      n = new Map();
    let r = t;
    for (const o of s) n.set(++r, o);
    ((this.pagesNumber += s.length), this.#u(!1));
    const a = this.#n;
    (a.set(e.subarray(0, t), 0),
      a.set(this.#l, t),
      a.set(e.subarray(t), t + s.length),
      this.#g(i, n),
      this.#p(),
      this.#d({ type: "paste" }),
      (this.#l = null));
  }
  #g(t, e) {
    const i = this.#r,
      s = this.#n,
      n = new Map();
    for (let r = 0, a = this.#a; r < a; r++) {
      const a = e?.get(r + 1);
      if (a) {
        i[r] = -a;
        continue;
      }
      const o = s[r],
        l = n.get(o) || 0;
      ((i[r] = t.get(o)?.[l]), n.set(o, l + 1));
    }
  }
  hasBeenAltered() {
    return null !== this.#n;
  }
  getPageMappingForSaving() {
    const t = this.#s;
    let e = 0;
    for (const s of t.values()) e = Math.max(e, s.length);
    const i = new Array(e);
    for (let s = 0; s < e; s++)
      i[s] = { document: null, pageIndices: [], includePages: [] };
    for (const [s, n] of t)
      for (let t = 0, e = n.length; t < e; t++)
        i[t].includePages.push([s - 1, n[t] - 1]);
    for (const { includePages: s, pageIndices: n } of i) {
      s.sort((t, e) => t[0] - e[0]);
      for (let t = 0, e = s.length; t < e; t++)
        (n.push(s[t][1]), (s[t] = s[t][0]));
    }
    return i;
  }
  getPrevPageNumber(t) {
    return this.#r[t - 1] ?? 0;
  }
  getPageNumber(t) {
    return this.#s ? (this.#s.get(t)?.[0] ?? 0) : t;
  }
  getPageId(t) {
    return this.#n?.[t - 1] ?? t;
  }
  getMapping() {
    return this.#n.subarray(0, this.pagesNumber);
  }
}
(i(4972),
  i(4628),
  i(7642),
  i(8004),
  i(3853),
  i(5876),
  i(2475),
  i(5024),
  i(1698),
  i(8454),
  i(9452),
  i(4979),
  i(3110),
  i(9314),
  i(3579),
  i(9112));
class _t {
  #m = null;
  #f = null;
  #b;
  #v = null;
  #y = null;
  #w = null;
  #A = null;
  #x = null;
  static #S = null;
  constructor(t) {
    ((this.#b = t),
      (_t.#S ||= Object.freeze({
        freetext: "pdfjs-editor-remove-freetext-button",
        highlight: "pdfjs-editor-remove-highlight-button",
        ink: "pdfjs-editor-remove-ink-button",
        stamp: "pdfjs-editor-remove-stamp-button",
        signature: "pdfjs-editor-remove-signature-button",
      })));
  }
  render() {
    const t = (this.#m = document.createElement("div"));
    (t.classList.add("editToolbar", "hidden"),
      t.setAttribute("role", "toolbar"));
    const e = this.#b._uiManager._signal;
    e instanceof AbortSignal &&
      !e.aborted &&
      (t.addEventListener("contextmenu", nt, { signal: e }),
      t.addEventListener("pointerdown", _t.#E, { signal: e }));
    const i = (this.#v = document.createElement("div"));
    ((i.className = "buttons"), t.append(i));
    const s = this.#b.toolbarPosition;
    if (s) {
      const { style: e } = t,
        i = "ltr" === this.#b._uiManager.direction ? 1 - s[0] : s[0];
      ((e.insetInlineEnd = 100 * i + "%"),
        (e.top = `calc(${100 * s[1]}% + var(--editor-toolbar-vert-offset))`));
    }
    return t;
  }
  get div() {
    return this.#m;
  }
  static #E(t) {
    t.stopPropagation();
  }
  #C(t) {
    ((this.#b._focusEventsAllowed = !1), rt(t));
  }
  #_(t) {
    ((this.#b._focusEventsAllowed = !0), rt(t));
  }
  #T(t) {
    const e = this.#b._uiManager._signal;
    return (
      e instanceof AbortSignal &&
      !e.aborted &&
      (t.addEventListener("focusin", this.#C.bind(this), {
        capture: !0,
        signal: e,
      }),
      t.addEventListener("focusout", this.#_.bind(this), {
        capture: !0,
        signal: e,
      }),
      t.addEventListener("contextmenu", nt, { signal: e }),
      !0)
    );
  }
  hide() {
    (this.#m.classList.add("hidden"), this.#f?.hideDropdown());
  }
  show() {
    (this.#m.classList.remove("hidden"), this.#y?.shown(), this.#w?.shown());
  }
  addDeleteButton() {
    const { editorType: t, _uiManager: e } = this.#b,
      i = document.createElement("button");
    (i.classList.add("basic", "deleteButton"),
      (i.tabIndex = 0),
      i.setAttribute("data-l10n-id", _t.#S[t]),
      this.#T(i) &&
        i.addEventListener(
          "click",
          (t) => {
            e.delete();
          },
          { signal: e._signal },
        ),
      this.#v.append(i));
  }
  get #M() {
    const t = document.createElement("div");
    return ((t.className = "divider"), t);
  }
  async addAltText(t) {
    const e = await t.render();
    (this.#T(e), this.#v.append(e, this.#M), (this.#y = t));
  }
  addComment(t, e = null) {
    if (this.#w) return;
    const i = t.renderForToolbar();
    if (!i) return;
    this.#T(i);
    const s = (this.#A = this.#M);
    (e
      ? (this.#v.insertBefore(i, e), this.#v.insertBefore(s, e))
      : this.#v.append(i, s),
      (this.#w = t),
      (t.toolbar = this));
  }
  addColorPicker(t) {
    if (this.#f) return;
    this.#f = t;
    const e = t.renderButton();
    (this.#T(e), this.#v.append(e, this.#M));
  }
  async addEditSignatureButton(t) {
    const e = (this.#x = await t.renderEditButton(this.#b));
    (this.#T(e), this.#v.append(e, this.#M));
  }
  removeButton(t) {
    "comment" === t &&
      (this.#w?.removeToolbarCommentButton(),
      (this.#w = null),
      this.#A?.remove(),
      (this.#A = null));
  }
  async addButton(t, e) {
    switch (t) {
      case "colorPicker":
        e && this.addColorPicker(e);
        break;
      case "altText":
        e && (await this.addAltText(e));
        break;
      case "editSignature":
        e && (await this.addEditSignatureButton(e));
        break;
      case "delete":
        this.addDeleteButton();
        break;
      case "comment":
        e && this.addComment(e);
    }
  }
  async addButtonBefore(t, e, i) {
    if (!e && "comment" === t) return;
    const s = this.#v.querySelector(i);
    s && "comment" === t && this.addComment(e, s);
  }
  updateEditSignatureButton(t) {
    this.#x && (this.#x.title = t);
  }
  remove() {
    (this.#m.remove(), this.#f?.destroy(), (this.#f = null));
  }
}
class Tt {
  #v = null;
  #m = null;
  #D;
  constructor(t) {
    this.#D = t;
  }
  #P() {
    const t = (this.#m = document.createElement("div"));
    ((t.className = "editToolbar"), t.setAttribute("role", "toolbar"));
    const e = this.#D._signal;
    e instanceof AbortSignal &&
      !e.aborted &&
      t.addEventListener("contextmenu", nt, { signal: e });
    const i = (this.#v = document.createElement("div"));
    return (
      (i.className = "buttons"),
      t.append(i),
      this.#D.hasCommentManager() &&
        this.#k(
          "commentButton",
          "pdfjs-comment-floating-button",
          "pdfjs-comment-floating-button-label",
          () => {
            this.#D.commentSelection("floating_button");
          },
        ),
      this.#k(
        "highlightButton",
        "pdfjs-highlight-floating-button1",
        "pdfjs-highlight-floating-button-label",
        () => {
          this.#D.highlightSelection("floating_button");
        },
      ),
      t
    );
  }
  #I(t, e) {
    let i = 0,
      s = 0;
    for (const n of t) {
      const t = n.y + n.height;
      if (t < i) continue;
      const r = n.x + (e ? n.width : 0);
      t > i ? ((s = r), (i = t)) : e ? r > s && (s = r) : r < s && (s = r);
    }
    return [e ? 1 - s : s, i];
  }
  show(t, e, i) {
    const [s, n] = this.#I(e, i),
      { style: r } = (this.#m ||= this.#P());
    (t.append(this.#m),
      (r.insetInlineEnd = 100 * s + "%"),
      (r.top = `calc(${100 * n}% + var(--editor-toolbar-vert-offset))`));
  }
  hide() {
    this.#m.remove();
  }
  #k(t, e, i, s) {
    const n = document.createElement("button");
    (n.classList.add("basic", t),
      (n.tabIndex = 0),
      n.setAttribute("data-l10n-id", e));
    const r = document.createElement("span");
    (n.append(r),
      (r.className = "visuallyHidden"),
      r.setAttribute("data-l10n-id", i));
    const a = this.#D._signal;
    (a instanceof AbortSignal &&
      !a.aborted &&
      (n.addEventListener("contextmenu", nt, { signal: a }),
      n.addEventListener("click", s, { signal: a })),
      this.#v.append(n));
  }
}
function Mt(t, e, i) {
  for (const s of i) e.addEventListener(s, t[s].bind(t));
}
class Dt {
  static #R = NaN;
  static #B = null;
  static #F = NaN;
  static #L = null;
  static initializeAndAddPointerId(t) {
    (Dt.#B ||= new Set()).add(t);
  }
  static setPointer(t, e) {
    ((Dt.#R ||= e), (Dt.#L ??= t));
  }
  static setTimeStamp(t) {
    Dt.#F = t;
  }
  static isSamePointerId(t) {
    return Dt.#R === t;
  }
  static isSamePointerIdOrRemove(t) {
    return Dt.#R === t || (Dt.#B?.delete(t), !1);
  }
  static isSamePointerType(t) {
    return Dt.#L === t;
  }
  static isInitializedAndDifferentPointerType(t) {
    return null !== Dt.#L && !Dt.isSamePointerType(t);
  }
  static isSameTimeStamp(t) {
    return Dt.#F === t;
  }
  static isUsingMultiplePointers() {
    return Dt.#B?.size >= 1;
  }
  static clearPointerType() {
    Dt.#L = null;
  }
  static clearPointerIds() {
    ((Dt.#R = NaN), (Dt.#B = null));
  }
  static clearTimeStamp() {
    Dt.#F = NaN;
  }
}
class Pt {
  #O = 0;
  get id() {
    return `${o}${this.#O++}`;
  }
}
class kt {
  #N = U();
  #O = 0;
  #U = null;
  static get _isSVGFittingCanvas() {
    const t = new OffscreenCanvas(1, 3).getContext("2d", {
        willReadFrequently: !0,
      }),
      e = new Image();
    return (
      (e.src =
        'data:image/svg+xml;charset=UTF-8,<svg viewBox="0 0 1 1" width="1" height="1" xmlns="http://www.w3.org/2000/svg"><rect width="1" height="1" style="fill:red;"/></svg>'),
      E(
        this,
        "_isSVGFittingCanvas",
        e
          .decode()
          .then(
            () => (
              t.drawImage(e, 0, 0, 1, 1, 0, 0, 1, 3),
              0 === new Uint32Array(t.getImageData(0, 0, 1, 1).data.buffer)[0]
            ),
          ),
      )
    );
  }
  async #z(t, e) {
    this.#U ||= new Map();
    let i = this.#U.get(t);
    if (null === i) return null;
    if (i?.bitmap) return ((i.refCounter += 1), i);
    try {
      let t;
      if (
        ((i ||= {
          bitmap: null,
          id: `image_${this.#N}_${this.#O++}`,
          refCounter: 0,
          isSvg: !1,
        }),
        "string" == typeof e
          ? ((i.url = e), (t = await K(e, "blob")))
          : e instanceof File
            ? (t = i.file = e)
            : e instanceof Blob && (t = e),
        "image/svg+xml" === t.type)
      ) {
        const e = kt._isSVGFittingCanvas,
          s = new FileReader(),
          n = new Image(),
          r = new Promise((t, r) => {
            ((n.onload = () => {
              ((i.bitmap = n), (i.isSvg = !0), t());
            }),
              (s.onload = async () => {
                const t = (i.svgUrl = s.result);
                n.src = (await e)
                  ? `${t}#svgView(preserveAspectRatio(none))`
                  : t;
              }),
              (n.onerror = s.onerror = r));
          });
        (s.readAsDataURL(t), await r);
      } else i.bitmap = await createImageBitmap(t);
      i.refCounter = 1;
    } catch (s) {
      i = null;
    }
    return (this.#U.set(t, i), i && this.#U.set(i.id, i), i);
  }
  async getFromFile(t) {
    const { lastModified: e, name: i, size: s, type: n } = t;
    return this.#z(`${e}_${i}_${s}_${n}`, t);
  }
  async getFromUrl(t) {
    return this.#z(t, t);
  }
  async getFromBlob(t, e) {
    const i = await e;
    return this.#z(t, i);
  }
  async getFromId(t) {
    this.#U ||= new Map();
    const e = this.#U.get(t);
    if (!e) return null;
    if (e.bitmap) return ((e.refCounter += 1), e);
    if (e.file) return this.getFromFile(e.file);
    if (e.blobPromise) {
      const { blobPromise: t } = e;
      return (delete e.blobPromise, this.getFromBlob(e.id, t));
    }
    return this.getFromUrl(e.url);
  }
  getFromCanvas(t, e) {
    this.#U ||= new Map();
    let i = this.#U.get(t);
    if (i?.bitmap) return ((i.refCounter += 1), i);
    const s = new OffscreenCanvas(e.width, e.height);
    return (
      s.getContext("2d").drawImage(e, 0, 0),
      (i = {
        bitmap: s.transferToImageBitmap(),
        id: `image_${this.#N}_${this.#O++}`,
        refCounter: 1,
        isSvg: !1,
      }),
      this.#U.set(t, i),
      this.#U.set(i.id, i),
      i
    );
  }
  getSvgUrl(t) {
    const e = this.#U.get(t);
    return e?.isSvg ? e.svgUrl : null;
  }
  deleteId(t) {
    this.#U ||= new Map();
    const e = this.#U.get(t);
    if (!e) return;
    if (((e.refCounter -= 1), 0 !== e.refCounter)) return;
    const { bitmap: i } = e;
    if (!e.url && !e.file) {
      const t = new OffscreenCanvas(i.width, i.height);
      (t.getContext("bitmaprenderer").transferFromImageBitmap(i),
        (e.blobPromise = t.convertToBlob()));
    }
    (i.close?.(), (e.bitmap = null));
  }
  isValidId(t) {
    return t.startsWith(`image_${this.#N}_`);
  }
}
class It {
  #H = [];
  #j = !1;
  #G;
  #V = -1;
  constructor(t = 128) {
    this.#G = t;
  }
  add({
    cmd: t,
    undo: e,
    post: i,
    mustExec: s,
    type: n = NaN,
    overwriteIfSameType: r = !1,
    keepUndo: a = !1,
  }) {
    if ((s && t(), this.#j)) return;
    const o = { cmd: t, undo: e, post: i, type: n };
    if (-1 === this.#V)
      return (
        this.#H.length > 0 && (this.#H.length = 0),
        (this.#V = 0),
        void this.#H.push(o)
      );
    if (r && this.#H[this.#V].type === n)
      return (
        a && (o.undo = this.#H[this.#V].undo),
        void (this.#H[this.#V] = o)
      );
    const l = this.#V + 1;
    (l === this.#G
      ? this.#H.splice(0, 1)
      : ((this.#V = l), l < this.#H.length && this.#H.splice(l)),
      this.#H.push(o));
  }
  undo() {
    if (-1 === this.#V) return;
    this.#j = !0;
    const { undo: t, post: e } = this.#H[this.#V];
    (t(), e?.(), (this.#j = !1), (this.#V -= 1));
  }
  redo() {
    if (this.#V < this.#H.length - 1) {
      ((this.#V += 1), (this.#j = !0));
      const { cmd: t, post: e } = this.#H[this.#V];
      (t(), e?.(), (this.#j = !1));
    }
  }
  hasSomethingToUndo() {
    return -1 !== this.#V;
  }
  hasSomethingToRedo() {
    return this.#V < this.#H.length - 1;
  }
  cleanType(t) {
    if (-1 !== this.#V) {
      for (let e = this.#V; e >= 0; e--)
        if (this.#H[e].type !== t)
          return (this.#H.splice(e + 1, this.#V - e), void (this.#V = e));
      ((this.#H.length = 0), (this.#V = -1));
    }
  }
  destroy() {
    this.#H = null;
  }
}
class Rt {
  constructor(t) {
    ((this.buffer = []),
      (this.callbacks = new Map()),
      (this.allKeys = new Set()));
    const { isMac: e } = R.platform;
    for (const [i, s, n = {}] of t)
      for (const t of i) {
        const i = t.startsWith("mac+");
        e && i
          ? (this.callbacks.set(t.slice(4), { callback: s, options: n }),
            this.allKeys.add(t.split("+").at(-1)))
          : e ||
            i ||
            (this.callbacks.set(t, { callback: s, options: n }),
            this.allKeys.add(t.split("+").at(-1)));
      }
  }
  #W(t) {
    (t.altKey && this.buffer.push("alt"),
      t.ctrlKey && this.buffer.push("ctrl"),
      t.metaKey && this.buffer.push("meta"),
      t.shiftKey && this.buffer.push("shift"),
      this.buffer.push(t.key));
    const e = this.buffer.join("+");
    return ((this.buffer.length = 0), e);
  }
  exec(t, e) {
    if (!this.allKeys.has(e.key)) return;
    const i = this.callbacks.get(this.#W(e));
    if (!i) return;
    const {
      callback: s,
      options: { bubbles: n = !1, args: r = [], checker: a = null },
    } = i;
    (a && !a(t, e)) || (s.bind(t, ...r, e)(), n || rt(e));
  }
}
class Bt {
  static _colorsMapping = new Map([
    ["CanvasText", [0, 0, 0]],
    ["Canvas", [255, 255, 255]],
  ]);
  get _colors() {
    const t = new Map([
      ["CanvasText", null],
      ["Canvas", null],
    ]);
    return (
      (function (t) {
        const e = document.createElement("span");
        ((e.style.visibility = "hidden"),
          (e.style.colorScheme = "only light"),
          document.body.append(e));
        for (const i of t.keys()) {
          e.style.color = i;
          const s = window.getComputedStyle(e).color;
          t.set(i, lt(s));
        }
        e.remove();
      })(t),
      E(this, "_colors", t)
    );
  }
  convert(t) {
    const e = lt(t);
    if (!window.matchMedia("(forced-colors: active)").matches) return e;
    for (const [i, s] of this._colors)
      if (s.every((t, i) => t === e[i])) return Bt._colorsMapping.get(i);
    return e;
  }
  getHexCode(t) {
    const e = this._colors.get(t);
    return e ? F.makeHexColor(...e) : t;
  }
}
class Ft {
  #$ = new AbortController();
  #X = null;
  #q = null;
  #K = new Map();
  #Y = new Map();
  #J = null;
  #Q = null;
  #Z = null;
  #tt = new It();
  #et = null;
  #it = null;
  #st = null;
  #nt = 0;
  #rt = new Set();
  #at = null;
  #ot = null;
  #lt = new Set();
  _editorUndoBar = null;
  #ht = !1;
  #ct = !1;
  #dt = !1;
  #ut = null;
  #pt = null;
  #gt = null;
  #mt = null;
  #ft = !1;
  #bt = null;
  #vt = new Pt();
  #yt = !1;
  #wt = !1;
  #At = !1;
  #xt = null;
  #St = null;
  #Et = null;
  #Ct = null;
  #_t = null;
  #Tt = l.NONE;
  #Mt = new Set();
  #Dt = null;
  #Pt = null;
  #kt = null;
  #It = null;
  #Rt = null;
  #Bt = {
    isEditing: !1,
    isEmpty: !0,
    hasSomethingToUndo: !1,
    hasSomethingToRedo: !1,
    hasSelectedEditor: !1,
    hasSelectedText: !1,
  };
  #Ft = [0, 0];
  #Lt = null;
  #Ot = null;
  #Nt = null;
  #Ut = null;
  #zt = null;
  static TRANSLATE_SMALL = 1;
  static TRANSLATE_BIG = 10;
  static get _keyboardManager() {
    const t = Ft.prototype,
      e = (t) =>
        t.#Ot.contains(document.activeElement) &&
        "BUTTON" !== document.activeElement.tagName &&
        t.hasSomethingToControl(),
      i = (t, { target: e }) => {
        if (e instanceof HTMLInputElement) {
          const { type: t } = e;
          return "text" !== t && "number" !== t;
        }
        return !0;
      },
      s = this.TRANSLATE_SMALL,
      n = this.TRANSLATE_BIG;
    return E(
      this,
      "_keyboardManager",
      new Rt([
        [["ctrl+a", "mac+meta+a"], t.selectAll, { checker: i }],
        [["ctrl+z", "mac+meta+z"], t.undo, { checker: i }],
        [
          [
            "ctrl+y",
            "ctrl+shift+z",
            "mac+meta+shift+z",
            "ctrl+shift+Z",
            "mac+meta+shift+Z",
          ],
          t.redo,
          { checker: i },
        ],
        [
          [
            "Backspace",
            "alt+Backspace",
            "ctrl+Backspace",
            "shift+Backspace",
            "mac+Backspace",
            "mac+alt+Backspace",
            "mac+ctrl+Backspace",
            "Delete",
            "ctrl+Delete",
            "shift+Delete",
            "mac+Delete",
          ],
          t.delete,
          { checker: i },
        ],
        [
          ["Enter", "mac+Enter"],
          t.addNewEditorFromKeyboard,
          {
            checker: (t, { target: e }) =>
              !(e instanceof HTMLButtonElement) &&
              t.#Ot.contains(e) &&
              !t.isEnterHandled,
          },
        ],
        [
          [" ", "mac+ "],
          t.addNewEditorFromKeyboard,
          {
            checker: (t, { target: e }) =>
              !(e instanceof HTMLButtonElement) &&
              t.#Ot.contains(document.activeElement),
          },
        ],
        [["Escape", "mac+Escape"], t.unselectAll],
        [
          ["ArrowLeft", "mac+ArrowLeft"],
          t.translateSelectedEditors,
          { args: [-s, 0], checker: e },
        ],
        [
          ["ctrl+ArrowLeft", "mac+shift+ArrowLeft"],
          t.translateSelectedEditors,
          { args: [-n, 0], checker: e },
        ],
        [
          ["ArrowRight", "mac+ArrowRight"],
          t.translateSelectedEditors,
          { args: [s, 0], checker: e },
        ],
        [
          ["ctrl+ArrowRight", "mac+shift+ArrowRight"],
          t.translateSelectedEditors,
          { args: [n, 0], checker: e },
        ],
        [
          ["ArrowUp", "mac+ArrowUp"],
          t.translateSelectedEditors,
          { args: [0, -s], checker: e },
        ],
        [
          ["ctrl+ArrowUp", "mac+shift+ArrowUp"],
          t.translateSelectedEditors,
          { args: [0, -n], checker: e },
        ],
        [
          ["ArrowDown", "mac+ArrowDown"],
          t.translateSelectedEditors,
          { args: [0, s], checker: e },
        ],
        [
          ["ctrl+ArrowDown", "mac+shift+ArrowDown"],
          t.translateSelectedEditors,
          { args: [0, n], checker: e },
        ],
      ]),
    );
  }
  constructor(t, e, i, s, n, r, a, o, l, h, c, d, u, p, g, m) {
    const f = (this._signal = this.#$.signal);
    ((this.#Ot = t),
      (this.#Nt = e),
      (this.#Ut = i),
      (this.#J = s),
      (this.#et = n),
      (this.#Pt = r),
      (this.#Rt = o),
      (this._eventBus = a),
      a._on("editingaction", this.onEditingAction.bind(this), { signal: f }),
      a._on("pagechanging", this.onPageChanging.bind(this), { signal: f }),
      a._on("scalechanging", this.onScaleChanging.bind(this), { signal: f }),
      a._on("rotationchanging", this.onRotationChanging.bind(this), {
        signal: f,
      }),
      a._on("setpreference", this.onSetPreference.bind(this), { signal: f }),
      a._on(
        "switchannotationeditorparams",
        (t) => this.updateParams(t.type, t.value),
        { signal: f },
      ),
      window.addEventListener(
        "pointerdown",
        () => {
          this.#wt = !0;
        },
        { capture: !0, signal: f },
      ),
      window.addEventListener(
        "pointerup",
        () => {
          this.#wt = !1;
        },
        { capture: !0, signal: f },
      ),
      window.addEventListener("beforeunload", this.#Ht.bind(this), {
        capture: !0,
        signal: f,
      }),
      this.#jt(),
      this.#Gt(),
      this.#Vt(),
      (this.#Q = o.annotationStorage),
      (this.#ut = o.filterFactory),
      (this.#kt = l),
      (this.#mt = h || null),
      (this.#ht = c),
      (this.#ct = d),
      (this.#dt = u),
      (this.#_t = p || null),
      (this.viewParameters = { realScale: q.PDF_TO_CSS_UNITS, rotation: 0 }),
      (this.isShiftKeyDown = !1),
      (this._editorUndoBar = g || null),
      (this._supportsPinchToZoom = !1 !== m),
      n?.setSidebarUiManager(this));
  }
  destroy() {
    (this.#zt?.resolve(),
      (this.#zt = null),
      this.#$?.abort(),
      (this.#$ = null),
      (this._signal = null));
    for (const t of this.#Y.values()) t.destroy();
    (this.#Y.clear(),
      this.#K.clear(),
      this.#lt.clear(),
      this.#Ct?.clear(),
      (this.#X = null),
      this.#Mt.clear(),
      this.#tt.destroy(),
      this.#J?.destroy(),
      this.#et?.destroy(),
      this.#Pt?.destroy(),
      this.#bt?.hide(),
      (this.#bt = null),
      this.#Et?.destroy(),
      (this.#Et = null),
      (this.#q = null),
      this.#pt && (clearTimeout(this.#pt), (this.#pt = null)),
      this.#Lt && (clearTimeout(this.#Lt), (this.#Lt = null)),
      this._editorUndoBar?.destroy(),
      (this.#Rt = null));
  }
  combinedSignal(t) {
    return AbortSignal.any([this._signal, t.signal]);
  }
  get mlManager() {
    return this.#_t;
  }
  get useNewAltTextFlow() {
    return this.#ct;
  }
  get useNewAltTextWhenAddingImage() {
    return this.#dt;
  }
  get hcmFilter() {
    return E(
      this,
      "hcmFilter",
      this.#kt
        ? this.#ut.addHCMFilter(this.#kt.foreground, this.#kt.background)
        : "none",
    );
  }
  get direction() {
    return E(this, "direction", getComputedStyle(this.#Ot).direction);
  }
  get _highlightColors() {
    return E(
      this,
      "_highlightColors",
      this.#mt
        ? new Map(
            this.#mt
              .split(",")
              .map(
                (t) => (
                  ((t = t.split("=").map((t) => t.trim()))[1] =
                    t[1].toUpperCase()),
                  t
                ),
              ),
          )
        : null,
    );
  }
  get highlightColors() {
    const { _highlightColors: t } = this;
    if (!t) return E(this, "highlightColors", null);
    const e = new Map(),
      i = !!this.#kt;
    for (const [s, n] of t) {
      const t = s.endsWith("_HCM");
      i && t ? e.set(s.replace("_HCM", ""), n) : i || t || e.set(s, n);
    }
    return E(this, "highlightColors", e);
  }
  get highlightColorNames() {
    return E(
      this,
      "highlightColorNames",
      this.highlightColors
        ? new Map(Array.from(this.highlightColors, (t) => t.reverse()))
        : null,
    );
  }
  getNonHCMColor(t) {
    if (!this._highlightColors) return t;
    const e = this.highlightColorNames.get(t);
    return this._highlightColors.get(e) || t;
  }
  getNonHCMColorName(t) {
    return this.highlightColorNames.get(t) || t;
  }
  setCurrentDrawingSession(t) {
    (t
      ? (this.unselectAll(), this.disableUserSelect(!0))
      : this.disableUserSelect(!1),
      (this.#st = t));
  }
  setMainHighlightColorPicker(t) {
    this.#Et = t;
  }
  editAltText(t, e = !1) {
    this.#J?.editAltText(this, t, e);
  }
  hasCommentManager() {
    return !!this.#et;
  }
  editComment(t, e, i, s) {
    this.#et?.showDialog(this, t, e, i, s);
  }
  selectComment(t, e) {
    const i = this.#Y.get(t),
      s = i?.getEditorByUID(e);
    s?.toggleComment(!0, !0);
  }
  updateComment(t) {
    this.#et?.updateComment(t.getData());
  }
  updatePopupColor(t) {
    this.#et?.updatePopupColor(t);
  }
  removeComment(t) {
    this.#et?.removeComments([t.uid]);
  }
  deleteComment(t, e) {
    const i = () => {
      t.comment = e;
    };
    this.addCommands({
      cmd: () => {
        (this._editorUndoBar?.show(i, "comment"),
          this.toggleComment(null),
          (t.comment = null));
      },
      undo: i,
      mustExec: !0,
    });
  }
  toggleComment(t, e, i = void 0) {
    this.#et?.toggleCommentPopup(t, e, i);
  }
  makeCommentColor(t, e) {
    return (t && this.#et?.makeCommentColor(t, e)) || null;
  }
  getCommentDialogElement() {
    return this.#et?.dialogElement || null;
  }
  async waitForEditorsRendered(t) {
    if (this.#Y.has(t - 1)) return;
    const { resolve: e, promise: i } = Promise.withResolvers(),
      s = (i) => {
        i.pageNumber === t && (this._eventBus._off("editorsrendered", s), e());
      };
    (this._eventBus.on("editorsrendered", s), await i);
  }
  getSignature(t) {
    this.#Pt?.getSignature({ uiManager: this, editor: t });
  }
  get signatureManager() {
    return this.#Pt;
  }
  switchToMode(t, e) {
    (this._eventBus.on("annotationeditormodechanged", e, {
      once: !0,
      signal: this._signal,
    }),
      this._eventBus.dispatch("showannotationeditorui", {
        source: this,
        mode: t,
      }));
  }
  setPreference(t, e) {
    this._eventBus.dispatch("setpreference", {
      source: this,
      name: t,
      value: e,
    });
  }
  onSetPreference({ name: t, value: e }) {
    "enableNewAltTextWhenAddingImage" === t && (this.#dt = e);
  }
  onPageChanging({ pageNumber: t }) {
    this.#nt = t - 1;
  }
  deletePage(t) {
    for (const e of this.getEditors(t)) e.remove();
    (this.#Y.delete(t), this.#nt === t && (this.#nt = 0));
  }
  focusMainContainer() {
    this.#Ot.focus();
  }
  findParent(t, e) {
    for (const i of this.#Y.values()) {
      const { x: s, y: n, width: r, height: a } = i.div.getBoundingClientRect();
      if (t >= s && t <= s + r && e >= n && e <= n + a) return i;
    }
    return null;
  }
  disableUserSelect(t = !1) {
    this.#Nt.classList.toggle("noUserSelect", t);
  }
  addShouldRescale(t) {
    this.#lt.add(t);
  }
  removeShouldRescale(t) {
    this.#lt.delete(t);
  }
  onScaleChanging({ scale: t }) {
    (this.commitOrRemove(),
      (this.viewParameters.realScale = t * q.PDF_TO_CSS_UNITS));
    for (const e of this.#lt) e.onScaleChanging();
    this.#st?.onScaleChanging();
  }
  onRotationChanging({ pagesRotation: t }) {
    (this.commitOrRemove(), (this.viewParameters.rotation = t));
  }
  #Wt({ anchorNode: t }) {
    return t.nodeType === Node.TEXT_NODE ? t.parentElement : t;
  }
  #$t(t) {
    const { currentLayer: e } = this;
    if (e.hasTextLayer(t)) return e;
    for (const i of this.#Y.values()) if (i.hasTextLayer(t)) return i;
    return null;
  }
  highlightSelection(t = "", e = !1) {
    const i = document.getSelection();
    if (!i || i.isCollapsed) return;
    const { anchorNode: s, anchorOffset: n, focusNode: r, focusOffset: a } = i,
      o = i.toString(),
      h = this.#Wt(i).closest(".textLayer"),
      c = this.getSelectionBoxes(h);
    if (!c) return;
    i.empty();
    const d = this.#$t(h),
      u = this.#Tt === l.NONE,
      p = () => {
        const i = d?.createAndAddNewEditor({ x: 0, y: 0 }, !1, {
          methodOfCreation: t,
          boxes: c,
          anchorNode: s,
          anchorOffset: n,
          focusNode: r,
          focusOffset: a,
          text: o,
        });
        (u && this.showAllEditors("highlight", !0, !0), e && i?.editComment());
      };
    u ? this.switchToMode(l.HIGHLIGHT, p) : p();
  }
  commentSelection(t = "") {
    this.highlightSelection(t, !0);
  }
  #Ht(t) {
    (this.commitOrRemove(), this.currentLayer?.endDrawingSession(!1));
  }
  #Xt() {
    const t = document.getSelection();
    if (!t || t.isCollapsed) return;
    const e = this.#Wt(t).closest(".textLayer"),
      i = this.getSelectionBoxes(e);
    i &&
      ((this.#bt ||= new Tt(this)),
      this.#bt.show(e, i, "ltr" === this.direction));
  }
  getAndRemoveDataFromAnnotationStorage(t) {
    if (!this.#Q) return null;
    const e = `${o}${t}`,
      i = this.#Q.getRawValue(e);
    return (i && this.#Q.remove(e), i);
  }
  addToAnnotationStorage(t) {
    t.isEmpty() || !this.#Q || this.#Q.has(t.id) || this.#Q.setValue(t.id, t);
  }
  a11yAlert(t, e = null) {
    const i = this.#Ut;
    i &&
      (i.setAttribute("data-l10n-id", t),
      e
        ? i.setAttribute("data-l10n-args", JSON.stringify(e))
        : i.removeAttribute("data-l10n-args"));
  }
  #qt() {
    const t = document.getSelection();
    if (!t || t.isCollapsed)
      return void (
        this.#Dt &&
        (this.#bt?.hide(), (this.#Dt = null), this.#Kt({ hasSelectedText: !1 }))
      );
    const { anchorNode: e } = t;
    if (e === this.#Dt) return;
    const i = this.#Wt(t).closest(".textLayer");
    if (i) {
      if (
        (this.#bt?.hide(),
        (this.#Dt = e),
        this.#Kt({ hasSelectedText: !0 }),
        (this.#Tt === l.HIGHLIGHT || this.#Tt === l.NONE) &&
          (this.#Tt === l.HIGHLIGHT && this.showAllEditors("highlight", !0, !0),
          (this.#ft = this.isShiftKeyDown),
          !this.isShiftKeyDown))
      ) {
        const t = this.#Tt === l.HIGHLIGHT ? this.#$t(i) : null;
        if ((t?.toggleDrawing(), this.#wt)) {
          const e = new AbortController(),
            i = this.combinedSignal(e),
            s = (i) => {
              ("pointerup" === i.type && 0 !== i.button) ||
                (e.abort(),
                t?.toggleDrawing(!0),
                "pointerup" === i.type && this.#Yt("main_toolbar"));
            };
          (window.addEventListener("pointerup", s, { signal: i }),
            window.addEventListener("blur", s, { signal: i }));
        } else (t?.toggleDrawing(!0), this.#Yt("main_toolbar"));
      }
    } else
      this.#Dt &&
        (this.#bt?.hide(),
        (this.#Dt = null),
        this.#Kt({ hasSelectedText: !1 }));
  }
  #Yt(t = "") {
    this.#Tt === l.HIGHLIGHT
      ? this.highlightSelection(t)
      : this.#ht && this.#Xt();
  }
  #jt() {
    document.addEventListener("selectionchange", this.#qt.bind(this), {
      signal: this._signal,
    });
  }
  #Jt() {
    if (this.#gt) return;
    this.#gt = new AbortController();
    const t = this.combinedSignal(this.#gt);
    (window.addEventListener("focus", this.focus.bind(this), { signal: t }),
      window.addEventListener("blur", this.blur.bind(this), { signal: t }));
  }
  #Qt() {
    (this.#gt?.abort(), (this.#gt = null));
  }
  blur() {
    if (
      ((this.isShiftKeyDown = !1),
      this.#ft && ((this.#ft = !1), this.#Yt("main_toolbar")),
      !this.hasSelection)
    )
      return;
    const { activeElement: t } = document;
    for (const e of this.#Mt)
      if (e.div.contains(t)) {
        ((this.#St = [e, t]), (e._focusEventsAllowed = !1));
        break;
      }
  }
  focus() {
    if (!this.#St) return;
    const [t, e] = this.#St;
    ((this.#St = null),
      e.addEventListener(
        "focusin",
        () => {
          t._focusEventsAllowed = !0;
        },
        { once: !0, signal: this._signal },
      ),
      e.focus());
  }
  #Vt() {
    if (this.#xt) return;
    this.#xt = new AbortController();
    const t = this.combinedSignal(this.#xt);
    (window.addEventListener("keydown", this.keydown.bind(this), { signal: t }),
      window.addEventListener("keyup", this.keyup.bind(this), { signal: t }));
  }
  #Zt() {
    (this.#xt?.abort(), (this.#xt = null));
  }
  #te() {
    if (this.#it) return;
    this.#it = new AbortController();
    const t = this.combinedSignal(this.#it);
    (document.addEventListener("copy", this.copy.bind(this), { signal: t }),
      document.addEventListener("cut", this.cut.bind(this), { signal: t }),
      document.addEventListener("paste", this.paste.bind(this), { signal: t }));
  }
  #ee() {
    (this.#it?.abort(), (this.#it = null));
  }
  #Gt() {
    const t = this._signal;
    (document.addEventListener("dragover", this.dragOver.bind(this), {
      signal: t,
    }),
      document.addEventListener("drop", this.drop.bind(this), { signal: t }));
  }
  addEditListeners() {
    (this.#Vt(), this.setEditingState(!0));
  }
  removeEditListeners() {
    (this.#Zt(), this.setEditingState(!1));
  }
  dragOver(t) {
    for (const { type: e } of t.dataTransfer.items)
      for (const i of this.#ot)
        if (i.isHandlingMimeForPasting(e))
          return (
            (t.dataTransfer.dropEffect = "copy"),
            void t.preventDefault()
          );
  }
  drop(t) {
    for (const e of t.dataTransfer.items)
      for (const i of this.#ot)
        if (i.isHandlingMimeForPasting(e.type))
          return (i.paste(e, this.currentLayer), void t.preventDefault());
  }
  copy(t) {
    if ((t.preventDefault(), this.#X?.commitOrRemove(), !this.hasSelection))
      return;
    const e = [];
    for (const i of this.#Mt) {
      const t = i.serialize(!0);
      t && e.push(t);
    }
    0 !== e.length &&
      t.clipboardData.setData("application/pdfjs", JSON.stringify(e));
  }
  cut(t) {
    (this.copy(t), this.delete());
  }
  async paste(t) {
    t.preventDefault();
    const { clipboardData: e } = t;
    for (const r of e.items)
      for (const t of this.#ot)
        if (t.isHandlingMimeForPasting(r.type))
          return void t.paste(r, this.currentLayer);
    let i = e.getData("application/pdfjs");
    if (!i) return;
    try {
      i = JSON.parse(i);
    } catch (n) {
      return void n.message;
    }
    if (!Array.isArray(i)) return;
    this.unselectAll();
    const s = this.currentLayer;
    try {
      const t = [];
      for (const r of i) {
        const e = await s.deserialize(r);
        if (!e) return;
        t.push(e);
      }
      const e = () => {
          for (const e of t) this.#ie(e);
          this.#se(t);
        },
        n = () => {
          for (const e of t) e.remove();
        };
      this.addCommands({ cmd: e, undo: n, mustExec: !0 });
    } catch (n) {
      n.message;
    }
  }
  keydown(t) {
    (this.isShiftKeyDown || "Shift" !== t.key || (this.isShiftKeyDown = !0),
      this.#Tt === l.NONE ||
        this.isEditorHandlingKeyboard ||
        Ft._keyboardManager.exec(this, t));
  }
  keyup(t) {
    this.isShiftKeyDown &&
      "Shift" === t.key &&
      ((this.isShiftKeyDown = !1),
      this.#ft && ((this.#ft = !1), this.#Yt("main_toolbar")));
  }
  onEditingAction({ name: t }) {
    switch (t) {
      case "undo":
      case "redo":
      case "delete":
      case "selectAll":
        this[t]();
        break;
      case "highlightSelection":
        this.highlightSelection("context_menu");
        break;
      case "commentSelection":
        this.commentSelection("context_menu");
    }
  }
  #Kt(t) {
    Object.entries(t).some(([t, e]) => this.#Bt[t] !== e) &&
      (this._eventBus.dispatch("annotationeditorstateschanged", {
        source: this,
        details: Object.assign(this.#Bt, t),
      }),
      this.#Tt === l.HIGHLIGHT &&
        !1 === t.hasSelectedEditor &&
        this.#ne([[h.HIGHLIGHT_FREE, !0]]));
  }
  #ne(t) {
    this._eventBus.dispatch("annotationeditorparamschanged", {
      source: this,
      details: t,
    });
  }
  setEditingState(t) {
    t
      ? (this.#Jt(),
        this.#te(),
        this.#Kt({
          isEditing: this.#Tt !== l.NONE,
          isEmpty: this.#re(),
          hasSomethingToUndo: this.#tt.hasSomethingToUndo(),
          hasSomethingToRedo: this.#tt.hasSomethingToRedo(),
          hasSelectedEditor: !1,
        }))
      : (this.#Qt(),
        this.#ee(),
        this.#Kt({ isEditing: !1 }),
        this.disableUserSelect(!1));
  }
  registerEditorTypes(t) {
    if (!this.#ot) {
      this.#ot = t;
      for (const t of this.#ot) this.#ne(t.defaultPropertiesToUpdate);
    }
  }
  getId() {
    return this.#vt.id;
  }
  get currentLayer() {
    return this.#Y.get(this.#nt);
  }
  getLayer(t) {
    return this.#Y.get(t);
  }
  get currentPageIndex() {
    return this.#nt;
  }
  addLayer(t) {
    (this.#Y.set(t.pageIndex, t), this.#yt ? t.enable() : t.disable());
  }
  removeLayer(t) {
    this.#Y.delete(t.pageIndex);
  }
  async updateMode(t, e = null, i = !1, s = !1, n = !1, r = !1) {
    if (this.#Tt !== t && (!this.#zt || (await this.#zt.promise, this.#zt))) {
      if (
        ((this.#zt = Promise.withResolvers()),
        this.#st?.commitOrRemove(),
        this.#Tt === l.POPUP && this.#et?.hideSidebar(),
        this.#et?.destroyPopup(),
        (this.#Tt = t),
        t === l.NONE)
      ) {
        (this.setEditingState(!1), this.#ae());
        for (const t of this.#K.values()) t.hideStandaloneCommentButton();
        return (
          this._editorUndoBar?.hide(),
          this.toggleComment(null),
          void this.#zt.resolve()
        );
      }
      for (const t of this.#K.values()) t.addStandaloneCommentButton();
      (t === l.SIGNATURE && (await this.#Pt?.loadSignatures()),
        i && Dt.clearPointerType(),
        this.setEditingState(!0),
        await this.#oe(),
        this.unselectAll());
      for (const e of this.#Y.values()) e.updateMode(t);
      if (t === l.POPUP) {
        this.#q ||= await this.#Rt.getAnnotationsByType(
          new Set(this.#ot.map((t) => t._editorType)),
        );
        const t = new Set(),
          e = [];
        for (const i of this.#K.values()) {
          const { annotationElementId: s, hasComment: n, deleted: r } = i;
          (s && t.add(s), n && !r && e.push(i.getData()));
        }
        for (const i of this.#q) {
          const { id: s, popupRef: n, contentsObj: r } = i;
          n && r?.str && !t.has(s) && !this.#rt.has(s) && e.push(i);
        }
        this.#et?.showSidebar(e);
      }
      if (!e)
        return (s && this.addNewEditorFromKeyboard(), void this.#zt.resolve());
      for (const t of this.#K.values())
        t.uid === e
          ? (this.setSelected(t),
            r ? t.editComment() : n ? t.enterInEditMode() : t.focus())
          : t.unselect();
      this.#zt.resolve();
    }
  }
  addNewEditorFromKeyboard() {
    this.currentLayer.canCreateNewEmptyEditor() &&
      this.currentLayer.addNewEditor();
  }
  updateToolbar(t) {
    t.mode !== this.#Tt &&
      this._eventBus.dispatch("switchannotationeditormode", {
        source: this,
        ...t,
      });
  }
  updateParams(t, e) {
    if (this.#ot) {
      switch (t) {
        case h.CREATE:
          return void this.currentLayer.addNewEditor(e);
        case h.HIGHLIGHT_SHOW_ALL:
          (this._eventBus.dispatch("reporttelemetry", {
            source: this,
            details: {
              type: "editing",
              data: { type: "highlight", action: "toggle_visibility" },
            },
          }),
            (this.#It ||= new Map()).set(t, e),
            this.showAllEditors("highlight", e));
      }
      if (this.hasSelection) for (const i of this.#Mt) i.updateParams(t, e);
      else for (const i of this.#ot) i.updateDefaultParams(t, e);
    }
  }
  showAllEditors(t, e, i = !1) {
    for (const s of this.#K.values()) s.editorType === t && s.show(e);
    (this.#It?.get(h.HIGHLIGHT_SHOW_ALL) ?? !0) !== e &&
      this.#ne([[h.HIGHLIGHT_SHOW_ALL, e]]);
  }
  enableWaiting(t = !1) {
    if (this.#At !== t) {
      this.#At = t;
      for (const e of this.#Y.values())
        (t ? e.disableClick() : e.enableClick(),
          e.div.classList.toggle("waiting", t));
    }
  }
  async #oe() {
    if (!this.#yt) {
      this.#yt = !0;
      const t = [];
      for (const e of this.#Y.values()) t.push(e.enable());
      await Promise.all(t);
      for (const e of this.#K.values()) e.enable();
    }
  }
  #ae() {
    if ((this.unselectAll(), this.#yt)) {
      this.#yt = !1;
      for (const t of this.#Y.values()) t.disable();
      for (const t of this.#K.values()) t.disable();
    }
  }
  *getEditors(t) {
    for (const e of this.#K.values()) e.pageIndex === t && (yield e);
  }
  getEditor(t) {
    return this.#K.get(t);
  }
  addEditor(t) {
    this.#K.set(t.id, t);
  }
  removeEditor(t) {
    (t.div.contains(document.activeElement) &&
      (this.#pt && clearTimeout(this.#pt),
      (this.#pt = setTimeout(() => {
        (this.focusMainContainer(), (this.#pt = null));
      }, 0))),
      this.#K.delete(t.id),
      t.annotationElementId && this.#Ct?.delete(t.annotationElementId),
      this.unselect(t),
      (t.annotationElementId && this.#rt.has(t.annotationElementId)) ||
        this.#Q?.remove(t.id));
  }
  addDeletedAnnotationElement(t) {
    (this.#rt.add(t.annotationElementId),
      this.addChangedExistingAnnotation(t),
      (t.deleted = !0));
  }
  isDeletedAnnotationElement(t) {
    return this.#rt.has(t);
  }
  removeDeletedAnnotationElement(t) {
    (this.#rt.delete(t.annotationElementId),
      this.removeChangedExistingAnnotation(t),
      (t.deleted = !1));
  }
  #ie(t) {
    const e = this.#Y.get(t.pageIndex);
    e ? e.addOrRebuild(t) : (this.addEditor(t), this.addToAnnotationStorage(t));
  }
  setActiveEditor(t) {
    this.#X !== t && ((this.#X = t), t && this.#ne(t.propertiesToUpdate));
  }
  get #le() {
    let t = null;
    for (t of this.#Mt);
    return t;
  }
  updateUI(t) {
    this.#le === t && this.#ne(t.propertiesToUpdate);
  }
  updateUIForDefaultProperties(t) {
    this.#ne(t.defaultPropertiesToUpdate);
  }
  toggleSelected(t) {
    if (this.#Mt.has(t))
      return (
        this.#Mt.delete(t),
        t.unselect(),
        void this.#Kt({ hasSelectedEditor: this.hasSelection })
      );
    (this.#Mt.add(t),
      t.select(),
      this.#ne(t.propertiesToUpdate),
      this.#Kt({ hasSelectedEditor: !0 }));
  }
  setSelected(t) {
    (this.updateToolbar({ mode: t.mode, editId: t.uid }),
      this.#st?.commitOrRemove());
    for (const e of this.#Mt) e !== t && e.unselect();
    (this.#Mt.clear(),
      this.#Mt.add(t),
      t.select(),
      this.#ne(t.propertiesToUpdate),
      this.#Kt({ hasSelectedEditor: !0 }));
  }
  isSelected(t) {
    return this.#Mt.has(t);
  }
  get firstSelectedEditor() {
    return this.#Mt.values().next().value;
  }
  unselect(t) {
    (t.unselect(),
      this.#Mt.delete(t),
      this.#Kt({ hasSelectedEditor: this.hasSelection }));
  }
  get hasSelection() {
    return 0 !== this.#Mt.size;
  }
  get isEnterHandled() {
    return 1 === this.#Mt.size && this.firstSelectedEditor.isEnterHandled;
  }
  undo() {
    (this.#tt.undo(),
      this.#Kt({
        hasSomethingToUndo: this.#tt.hasSomethingToUndo(),
        hasSomethingToRedo: !0,
        isEmpty: this.#re(),
      }),
      this._editorUndoBar?.hide());
  }
  redo() {
    (this.#tt.redo(),
      this.#Kt({
        hasSomethingToUndo: !0,
        hasSomethingToRedo: this.#tt.hasSomethingToRedo(),
        isEmpty: this.#re(),
      }));
  }
  addCommands(t) {
    (this.#tt.add(t),
      this.#Kt({
        hasSomethingToUndo: !0,
        hasSomethingToRedo: !1,
        isEmpty: this.#re(),
      }));
  }
  cleanUndoStack(t) {
    this.#tt.cleanType(t);
  }
  #re() {
    if (0 === this.#K.size) return !0;
    if (1 === this.#K.size)
      for (const t of this.#K.values()) return t.isEmpty();
    return !1;
  }
  delete() {
    this.commitOrRemove();
    const t = this.currentLayer?.endDrawingSession(!0);
    if (!this.hasSelection && !t) return;
    const e = t ? [t] : [...this.#Mt],
      i = () => {
        for (const t of e) this.#ie(t);
      };
    this.addCommands({
      cmd: () => {
        this._editorUndoBar?.show(
          i,
          1 === e.length ? e[0].editorType : e.length,
        );
        for (const t of e) t.remove();
      },
      undo: i,
      mustExec: !0,
    });
  }
  commitOrRemove() {
    this.#X?.commitOrRemove();
  }
  hasSomethingToControl() {
    return this.#X || this.hasSelection;
  }
  #se(t) {
    for (const e of this.#Mt) e.unselect();
    this.#Mt.clear();
    for (const e of t) e.isEmpty() || (this.#Mt.add(e), e.select());
    this.#Kt({ hasSelectedEditor: this.hasSelection });
  }
  selectAll() {
    for (const t of this.#Mt) t.commit();
    this.#se(this.#K.values());
  }
  unselectAll() {
    if (
      (!this.#X || (this.#X.commitOrRemove(), this.#Tt === l.NONE)) &&
      !this.#st?.commitOrRemove() &&
      this.hasSelection
    ) {
      for (const t of this.#Mt) t.unselect();
      (this.#Mt.clear(), this.#Kt({ hasSelectedEditor: !1 }));
    }
  }
  translateSelectedEditors(t, e, i = !1) {
    if ((i || this.commitOrRemove(), !this.hasSelection)) return;
    ((this.#Ft[0] += t), (this.#Ft[1] += e));
    const [s, n] = this.#Ft,
      r = [...this.#Mt];
    (this.#Lt && clearTimeout(this.#Lt),
      (this.#Lt = setTimeout(() => {
        ((this.#Lt = null),
          (this.#Ft[0] = this.#Ft[1] = 0),
          this.addCommands({
            cmd: () => {
              for (const t of r)
                this.#K.has(t.id) &&
                  (t.translateInPage(s, n), t.translationDone());
            },
            undo: () => {
              for (const t of r)
                this.#K.has(t.id) &&
                  (t.translateInPage(-s, -n), t.translationDone());
            },
            mustExec: !1,
          }));
      }, 1e3)));
    for (const a of r) (a.translateInPage(t, e), a.translationDone());
  }
  setUpDragSession() {
    if (this.hasSelection) {
      (this.disableUserSelect(!0), (this.#at = new Map()));
      for (const t of this.#Mt)
        this.#at.set(t, {
          savedX: t.x,
          savedY: t.y,
          savedPageIndex: t.pageIndex,
          newX: 0,
          newY: 0,
          newPageIndex: -1,
        });
    }
  }
  endDragSession() {
    if (!this.#at) return !1;
    this.disableUserSelect(!1);
    const t = this.#at;
    this.#at = null;
    let e = !1;
    for (const [{ x: s, y: n, pageIndex: r }, a] of t)
      ((a.newX = s),
        (a.newY = n),
        (a.newPageIndex = r),
        (e ||= s !== a.savedX || n !== a.savedY || r !== a.savedPageIndex));
    if (!e) return !1;
    const i = (t, e, i, s) => {
      if (this.#K.has(t.id)) {
        const n = this.#Y.get(s);
        n
          ? t._setParentAndPosition(n, e, i)
          : ((t.pageIndex = s), (t.x = e), (t.y = i));
      }
    };
    return (
      this.addCommands({
        cmd: () => {
          for (const [e, { newX: s, newY: n, newPageIndex: r }] of t)
            i(e, s, n, r);
        },
        undo: () => {
          for (const [e, { savedX: s, savedY: n, savedPageIndex: r }] of t)
            i(e, s, n, r);
        },
        mustExec: !0,
      }),
      !0
    );
  }
  dragSelectedEditors(t, e) {
    if (this.#at) for (const i of this.#at.keys()) i.drag(t, e);
  }
  rebuild(t) {
    if (null === t.parent) {
      const e = this.getLayer(t.pageIndex);
      e
        ? (e.changeParent(t), e.addOrRebuild(t))
        : (this.addEditor(t), this.addToAnnotationStorage(t), t.rebuild());
    } else t.parent.addOrRebuild(t);
  }
  get isEditorHandlingKeyboard() {
    return (
      this.getActive()?.shouldGetKeyboardEvents() ||
      (1 === this.#Mt.size &&
        this.firstSelectedEditor.shouldGetKeyboardEvents())
    );
  }
  isActive(t) {
    return this.#X === t;
  }
  getActive() {
    return this.#X;
  }
  getMode() {
    return this.#Tt;
  }
  isEditingMode() {
    return this.#Tt !== l.NONE;
  }
  get imageManager() {
    return E(this, "imageManager", new kt());
  }
  getSelectionBoxes(t) {
    if (!t) return null;
    const e = document.getSelection();
    for (let l = 0, h = e.rangeCount; l < h; l++)
      if (!t.contains(e.getRangeAt(l).commonAncestorContainer)) return null;
    const { x: i, y: s, width: n, height: r } = t.getBoundingClientRect();
    let a;
    switch (t.getAttribute("data-main-rotation")) {
      case "90":
        a = (t, e, a, o) => ({
          x: (e - s) / r,
          y: 1 - (t + a - i) / n,
          width: o / r,
          height: a / n,
        });
        break;
      case "180":
        a = (t, e, a, o) => ({
          x: 1 - (t + a - i) / n,
          y: 1 - (e + o - s) / r,
          width: a / n,
          height: o / r,
        });
        break;
      case "270":
        a = (t, e, a, o) => ({
          x: 1 - (e + o - s) / r,
          y: (t - i) / n,
          width: o / r,
          height: a / n,
        });
        break;
      default:
        a = (t, e, a, o) => ({
          x: (t - i) / n,
          y: (e - s) / r,
          width: a / n,
          height: o / r,
        });
    }
    const o = [];
    for (let l = 0, h = e.rangeCount; l < h; l++) {
      const t = e.getRangeAt(l);
      if (!t.collapsed)
        for (const { x: e, y: i, width: s, height: n } of t.getClientRects())
          0 !== s && 0 !== n && o.push(a(e, i, s, n));
    }
    return 0 === o.length ? null : o;
  }
  addChangedExistingAnnotation({ annotationElementId: t, id: e }) {
    (this.#Z ||= new Map()).set(t, e);
  }
  removeChangedExistingAnnotation({ annotationElementId: t }) {
    this.#Z?.delete(t);
  }
  renderAnnotationElement(t) {
    const e = this.#Z?.get(t.data.id);
    if (!e) return;
    const i = this.#Q.getRawValue(e);
    i &&
      (this.#Tt !== l.NONE || i.hasBeenModified) &&
      i.renderAnnotationElement(t);
  }
  setMissingCanvas(t, e, i) {
    const s = this.#Ct?.get(t);
    s && (s.setCanvas(e, i), this.#Ct.delete(t));
  }
  addMissingCanvas(t, e) {
    (this.#Ct ||= new Map()).set(t, e);
  }
}
class Lt {
  #y = null;
  #he = !1;
  #ce = null;
  #de = null;
  #ue = null;
  #pe = null;
  #ge = !1;
  #me = null;
  #b = null;
  #fe = null;
  #be = null;
  #ve = !1;
  static #ye = null;
  static _l10n = null;
  constructor(t) {
    ((this.#b = t),
      (this.#ve = t._uiManager.useNewAltTextFlow),
      (Lt.#ye ||= Object.freeze({
        added: "pdfjs-editor-new-alt-text-added-button",
        "added-label": "pdfjs-editor-new-alt-text-added-button-label",
        missing: "pdfjs-editor-new-alt-text-missing-button",
        "missing-label": "pdfjs-editor-new-alt-text-missing-button-label",
        review: "pdfjs-editor-new-alt-text-to-review-button",
        "review-label": "pdfjs-editor-new-alt-text-to-review-button-label",
      })));
  }
  static initialize(t) {
    Lt._l10n ??= t;
  }
  async render() {
    const t = (this.#ce = document.createElement("button"));
    ((t.className = "altText"), (t.tabIndex = "0"));
    const e = (this.#de = document.createElement("span"));
    (t.append(e),
      this.#ve
        ? (t.classList.add("new"),
          t.setAttribute("data-l10n-id", Lt.#ye.missing),
          e.setAttribute("data-l10n-id", Lt.#ye["missing-label"]))
        : (t.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-button"),
          e.setAttribute(
            "data-l10n-id",
            "pdfjs-editor-alt-text-button-label",
          )));
    const i = this.#b._uiManager._signal;
    (t.addEventListener("contextmenu", nt, { signal: i }),
      t.addEventListener("pointerdown", (t) => t.stopPropagation(), {
        signal: i,
      }));
    const s = (t) => {
      (t.preventDefault(),
        this.#b._uiManager.editAltText(this.#b),
        this.#ve &&
          this.#b._reportTelemetry({
            action: "pdfjs.image.alt_text.image_status_label_clicked",
            data: { label: this.#we },
          }));
    };
    return (
      t.addEventListener("click", s, { capture: !0, signal: i }),
      t.addEventListener(
        "keydown",
        (e) => {
          e.target === t && "Enter" === e.key && ((this.#ge = !0), s(e));
        },
        { signal: i },
      ),
      await this.#Ae(),
      t
    );
  }
  get #we() {
    return (
      (this.#y ? "added" : null === this.#y && this.guessedText && "review") ||
      "missing"
    );
  }
  finish() {
    this.#ce && (this.#ce.focus({ focusVisible: this.#ge }), (this.#ge = !1));
  }
  isEmpty() {
    return this.#ve ? null === this.#y : !this.#y && !this.#he;
  }
  hasData() {
    return this.#ve ? null !== this.#y || !!this.#fe : this.isEmpty();
  }
  get guessedText() {
    return this.#fe;
  }
  async setGuessedText(t) {
    null === this.#y &&
      ((this.#fe = t),
      (this.#be = await Lt._l10n.get(
        "pdfjs-editor-new-alt-text-generated-alt-text-with-disclaimer",
        { generatedAltText: t },
      )),
      this.#Ae());
  }
  toggleAltTextBadge(t = !1) {
    if (!this.#ve || this.#y)
      return (this.#me?.remove(), void (this.#me = null));
    if (!this.#me) {
      const t = (this.#me = document.createElement("div"));
      ((t.className = "noAltTextBadge"), this.#b.div.append(t));
    }
    this.#me.classList.toggle("hidden", !t);
  }
  serialize(t) {
    let e = this.#y;
    return (
      t || this.#fe !== e || (e = this.#be),
      {
        altText: e,
        decorative: this.#he,
        guessedText: this.#fe,
        textWithDisclaimer: this.#be,
      }
    );
  }
  get data() {
    return { altText: this.#y, decorative: this.#he };
  }
  set data({
    altText: t,
    decorative: e,
    guessedText: i,
    textWithDisclaimer: s,
    cancel: n = !1,
  }) {
    (i && ((this.#fe = i), (this.#be = s)),
      (this.#y === t && this.#he === e) ||
        (n || ((this.#y = t), (this.#he = e)), this.#Ae()));
  }
  toggle(t = !1) {
    this.#ce &&
      (!t && this.#pe && (clearTimeout(this.#pe), (this.#pe = null)),
      (this.#ce.disabled = !t));
  }
  shown() {
    this.#b._reportTelemetry({
      action: "pdfjs.image.alt_text.image_status_label_displayed",
      data: { label: this.#we },
    });
  }
  destroy() {
    (this.#ce?.remove(),
      (this.#ce = null),
      (this.#de = null),
      (this.#ue = null),
      this.#me?.remove(),
      (this.#me = null));
  }
  async #Ae() {
    const t = this.#ce;
    if (!t) return;
    if (this.#ve) {
      if (
        (t.classList.toggle("done", !!this.#y),
        t.setAttribute("data-l10n-id", Lt.#ye[this.#we]),
        this.#de?.setAttribute("data-l10n-id", Lt.#ye[`${this.#we}-label`]),
        !this.#y)
      )
        return void this.#ue?.remove();
    } else {
      if (!this.#y && !this.#he)
        return (t.classList.remove("done"), void this.#ue?.remove());
      (t.classList.add("done"),
        t.setAttribute("data-l10n-id", "pdfjs-editor-alt-text-edit-button"));
    }
    let e = this.#ue;
    if (!e) {
      ((this.#ue = e = document.createElement("span")),
        (e.className = "tooltip"),
        e.setAttribute("role", "tooltip"),
        (e.id = `alt-text-tooltip-${this.#b.id}`));
      const i = 100,
        s = this.#b._uiManager._signal;
      (s.addEventListener(
        "abort",
        () => {
          (clearTimeout(this.#pe), (this.#pe = null));
        },
        { once: !0 },
      ),
        t.addEventListener(
          "mouseenter",
          () => {
            this.#pe = setTimeout(() => {
              ((this.#pe = null),
                this.#ue.classList.add("show"),
                this.#b._reportTelemetry({ action: "alt_text_tooltip" }));
            }, i);
          },
          { signal: s },
        ),
        t.addEventListener(
          "mouseleave",
          () => {
            (this.#pe && (clearTimeout(this.#pe), (this.#pe = null)),
              this.#ue?.classList.remove("show"));
          },
          { signal: s },
        ));
    }
    (this.#he
      ? e.setAttribute(
          "data-l10n-id",
          "pdfjs-editor-alt-text-decorative-tooltip",
        )
      : (e.removeAttribute("data-l10n-id"), (e.textContent = this.#y)),
      e.parentNode || t.append(e));
    const i = this.#b.getElementForAltText();
    i?.setAttribute("aria-describedby", e.id);
  }
}
class Ot {
  #xe = null;
  #Se = null;
  #Ee = !1;
  #b = null;
  #Ce = null;
  #_e = null;
  #Te = null;
  #Me = null;
  #De = !1;
  #Pe = null;
  constructor(t) {
    this.#b = t;
  }
  renderForToolbar() {
    const t = (this.#Se = document.createElement("button"));
    return ((t.className = "comment"), this.#P(t, !1));
  }
  renderForStandalone() {
    const t = (this.#xe = document.createElement("button"));
    t.className = "annotationCommentButton";
    const e = this.#b.commentButtonPosition;
    if (e) {
      const { style: i } = t;
      ((i.insetInlineEnd = `calc(${100 * ("ltr" === this.#b._uiManager.direction ? 1 - e[0] : e[0])}% - var(--comment-button-dim))`),
        (i.top = `calc(${100 * e[1]}% - var(--comment-button-dim))`));
      const s = this.#b.commentButtonColor;
      s && (i.backgroundColor = s);
    }
    return this.#P(t, !0);
  }
  focusButton() {
    setTimeout(() => {
      (this.#xe ?? this.#Se)?.focus();
    }, 0);
  }
  onUpdatedColor() {
    if (!this.#xe) return;
    const t = this.#b.commentButtonColor;
    (t && (this.#xe.style.backgroundColor = t),
      this.#b._uiManager.updatePopupColor(this.#b));
  }
  get commentButtonWidth() {
    return (
      (this.#xe?.getBoundingClientRect().width ?? 0) /
      this.#b.parent.boundingClientRect.width
    );
  }
  get commentPopupPositionInLayer() {
    if (this.#Pe) return this.#Pe;
    if (!this.#xe) return null;
    const { x: t, y: e, height: i } = this.#xe.getBoundingClientRect(),
      { x: s, y: n, width: r, height: a } = this.#b.parent.boundingClientRect;
    return [(t - s) / r, (e + i - n) / a];
  }
  set commentPopupPositionInLayer(t) {
    this.#Pe = t;
  }
  hasDefaultPopupPosition() {
    return null === this.#Pe;
  }
  removeStandaloneCommentButton() {
    (this.#xe?.remove(), (this.#xe = null));
  }
  removeToolbarCommentButton() {
    (this.#Se?.remove(), (this.#Se = null));
  }
  setCommentButtonStates({ selected: t, hasPopup: e }) {
    this.#xe &&
      (this.#xe.classList.toggle("selected", t), (this.#xe.ariaExpanded = e));
  }
  #P(t, e) {
    if (!this.#b._uiManager.hasCommentManager()) return null;
    ((t.tabIndex = "0"),
      (t.ariaHasPopup = "dialog"),
      e
        ? ((t.ariaControls = "commentPopup"),
          t.setAttribute("data-l10n-id", "pdfjs-show-comment-button"))
        : ((t.ariaControlsElements = [
            this.#b._uiManager.getCommentDialogElement(),
          ]),
          t.setAttribute("data-l10n-id", "pdfjs-editor-add-comment-button")));
    const i = this.#b._uiManager._signal;
    if (!(i instanceof AbortSignal) || i.aborted) return t;
    (t.addEventListener("contextmenu", nt, { signal: i }),
      e &&
        (t.addEventListener(
          "focusin",
          (t) => {
            ((this.#b._focusEventsAllowed = !1), rt(t));
          },
          { capture: !0, signal: i },
        ),
        t.addEventListener(
          "focusout",
          (t) => {
            ((this.#b._focusEventsAllowed = !0), rt(t));
          },
          { capture: !0, signal: i },
        )),
      t.addEventListener("pointerdown", (t) => t.stopPropagation(), {
        signal: i,
      }));
    const s = (e) => {
      (e.preventDefault(),
        t === this.#Se ? this.edit() : this.#b.toggleComment(!0));
    };
    return (
      t.addEventListener("click", s, { capture: !0, signal: i }),
      t.addEventListener(
        "keydown",
        (e) => {
          e.target === t && "Enter" === e.key && ((this.#Ee = !0), s(e));
        },
        { signal: i },
      ),
      t.addEventListener(
        "pointerenter",
        () => {
          this.#b.toggleComment(!1, !0);
        },
        { signal: i },
      ),
      t.addEventListener(
        "pointerleave",
        () => {
          this.#b.toggleComment(!1, !1);
        },
        { signal: i },
      ),
      t
    );
  }
  edit(t) {
    const e = this.commentPopupPositionInLayer;
    let i, s;
    if (e) [i, s] = e;
    else {
      [i, s] = this.#b.commentButtonPosition;
      const { width: t, height: e, x: n, y: r } = this.#b;
      ((i = n + i * t), (s = r + s * e));
    }
    const n = this.#b.parent.boundingClientRect,
      { x: r, y: a, width: o, height: l } = n;
    this.#b._uiManager.editComment(this.#b, r + i * o, a + s * l, {
      ...t,
      parentDimensions: n,
    });
  }
  finish() {
    this.#Se && (this.#Se.focus({ focusVisible: this.#Ee }), (this.#Ee = !1));
  }
  isDeleted() {
    return this.#De || "" === this.#Te;
  }
  isEmpty() {
    return null === this.#Te;
  }
  hasBeenEdited() {
    return this.isDeleted() || this.#Te !== this.#Ce;
  }
  serialize() {
    return this.data;
  }
  get data() {
    return {
      text: this.#Te,
      richText: this.#_e,
      date: this.#Me,
      deleted: this.isDeleted(),
    };
  }
  set data(t) {
    if ((t !== this.#Te && (this.#_e = null), null === t))
      return ((this.#Te = ""), void (this.#De = !0));
    ((this.#Te = t), (this.#Me = new Date()), (this.#De = !1));
  }
  restoreData({ text: t, richText: e, date: i }) {
    ((this.#Te = t), (this.#_e = e), (this.#Me = i), (this.#De = !1));
  }
  setInitialText(t, e = null) {
    ((this.#Ce = t), (this.data = t), (this.#Me = null), (this.#_e = e));
  }
  shown() {}
  destroy() {
    (this.#Se?.remove(),
      (this.#Se = null),
      this.#xe?.remove(),
      (this.#xe = null),
      (this.#Te = ""),
      (this.#_e = null),
      (this.#Me = null),
      (this.#b = null),
      (this.#Ee = !1),
      (this.#De = !1));
  }
}
class Nt {
  #Ot;
  #ke = !1;
  #Ie = null;
  #Re;
  #Be;
  #Fe;
  #Le;
  #Oe = null;
  #Ne;
  #Ue = null;
  #ze;
  #He = null;
  constructor({
    container: t,
    isPinchingDisabled: e = null,
    isPinchingStopped: i = null,
    onPinchStart: s = null,
    onPinching: n = null,
    onPinchEnd: r = null,
    signal: a,
  }) {
    ((this.#Ot = t),
      (this.#Ie = i),
      (this.#Re = e),
      (this.#Be = s),
      (this.#Fe = n),
      (this.#Le = r),
      (this.#ze = new AbortController()),
      (this.#Ne = AbortSignal.any([a, this.#ze.signal])),
      t.addEventListener("touchstart", this.#je.bind(this), {
        passive: !1,
        signal: this.#Ne,
      }));
  }
  get MIN_TOUCH_DISTANCE_TO_PINCH() {
    return 35 / ut.pixelRatio;
  }
  #je(t) {
    if (this.#Re?.()) return;
    if (1 === t.touches.length) {
      if (this.#Oe) return;
      const t = (this.#Oe = new AbortController()),
        e = AbortSignal.any([this.#Ne, t.signal]),
        i = this.#Ot,
        s = { capture: !0, signal: e, passive: !1 },
        n = (t) => {
          "touch" === t.pointerType && (this.#Oe?.abort(), (this.#Oe = null));
        };
      return (
        i.addEventListener(
          "pointerdown",
          (t) => {
            "touch" === t.pointerType && (rt(t), n(t));
          },
          s,
        ),
        i.addEventListener("pointerup", n, s),
        void i.addEventListener("pointercancel", n, s)
      );
    }
    if (!this.#He) {
      this.#He = new AbortController();
      const t = AbortSignal.any([this.#Ne, this.#He.signal]),
        e = this.#Ot,
        i = { signal: t, capture: !1, passive: !1 };
      e.addEventListener("touchmove", this.#Ge.bind(this), i);
      const s = this.#Ve.bind(this);
      (e.addEventListener("touchend", s, i),
        e.addEventListener("touchcancel", s, i),
        (i.capture = !0),
        e.addEventListener("pointerdown", rt, i),
        e.addEventListener("pointermove", rt, i),
        e.addEventListener("pointercancel", rt, i),
        e.addEventListener("pointerup", rt, i),
        this.#Be?.());
    }
    if ((rt(t), 2 !== t.touches.length || this.#Ie?.()))
      return void (this.#Ue = null);
    let [e, i] = t.touches;
    (e.identifier > i.identifier && ([e, i] = [i, e]),
      (this.#Ue = {
        touch0X: e.screenX,
        touch0Y: e.screenY,
        touch1X: i.screenX,
        touch1Y: i.screenY,
      }));
  }
  #Ge(t) {
    if (!this.#Ue || 2 !== t.touches.length) return;
    rt(t);
    let [e, i] = t.touches;
    e.identifier > i.identifier && ([e, i] = [i, e]);
    const { screenX: s, screenY: n } = e,
      { screenX: r, screenY: a } = i,
      o = this.#Ue,
      { touch0X: l, touch0Y: h, touch1X: c, touch1Y: d } = o,
      u = c - l,
      p = d - h,
      g = r - s,
      m = a - n,
      f = Math.hypot(g, m) || 1,
      b = Math.hypot(u, p) || 1;
    if (!this.#ke && Math.abs(b - f) <= Nt.MIN_TOUCH_DISTANCE_TO_PINCH) return;
    if (
      ((o.touch0X = s),
      (o.touch0Y = n),
      (o.touch1X = r),
      (o.touch1Y = a),
      !this.#ke)
    )
      return void (this.#ke = !0);
    const v = [(s + r) / 2, (n + a) / 2];
    this.#Fe?.(v, b, f);
  }
  #Ve(t) {
    t.touches.length >= 2 ||
      (this.#He && (this.#He.abort(), (this.#He = null), this.#Le?.()),
      this.#Ue && (rt(t), (this.#Ue = null), (this.#ke = !1)));
  }
  destroy() {
    (this.#ze?.abort(),
      (this.#ze = null),
      this.#Oe?.abort(),
      (this.#Oe = null));
  }
}
class Ut {
  #We = null;
  #$e = null;
  #y = null;
  #w = null;
  #xe = null;
  #Xe = !1;
  #qe = null;
  #Ke = "";
  #Ye = null;
  #Je = null;
  #Qe = null;
  #Ze = null;
  #ti = null;
  #ei = "";
  #ii = !1;
  #si = null;
  #ni = !1;
  #ri = !1;
  #ai = !1;
  #oi = null;
  #li = 0;
  #hi = 0;
  #ci = null;
  #di = null;
  isSelected = !1;
  _isCopy = !1;
  _editToolbar = null;
  _initialOptions = Object.create(null);
  _initialData = null;
  _isVisible = !0;
  _uiManager = null;
  _focusEventsAllowed = !0;
  static _l10n = null;
  static _l10nResizer = null;
  #ui = !1;
  #pi = Ut._zIndex++;
  static _borderLineWidth = -1;
  static _colorManager = new Bt();
  static _zIndex = 1;
  static _telemetryTimeout = 1e3;
  static get _resizerKeyboardManager() {
    const t = Ut.prototype._resizeWithKeyboard,
      e = Ft.TRANSLATE_SMALL,
      i = Ft.TRANSLATE_BIG;
    return E(
      this,
      "_resizerKeyboardManager",
      new Rt([
        [["ArrowLeft", "mac+ArrowLeft"], t, { args: [-e, 0] }],
        [["ctrl+ArrowLeft", "mac+shift+ArrowLeft"], t, { args: [-i, 0] }],
        [["ArrowRight", "mac+ArrowRight"], t, { args: [e, 0] }],
        [["ctrl+ArrowRight", "mac+shift+ArrowRight"], t, { args: [i, 0] }],
        [["ArrowUp", "mac+ArrowUp"], t, { args: [0, -e] }],
        [["ctrl+ArrowUp", "mac+shift+ArrowUp"], t, { args: [0, -i] }],
        [["ArrowDown", "mac+ArrowDown"], t, { args: [0, e] }],
        [["ctrl+ArrowDown", "mac+shift+ArrowDown"], t, { args: [0, i] }],
        [["Escape", "mac+Escape"], Ut.prototype._stopResizingWithKeyboard],
      ]),
    );
  }
  constructor(t) {
    ((this.parent = t.parent),
      (this.id = t.id),
      (this.width = this.height = null),
      (this.pageIndex = t.parent.pageIndex),
      (this.name = t.name),
      (this.div = null),
      (this._uiManager = t.uiManager),
      (this.annotationElementId = null),
      (this._willKeepAspectRatio = !1),
      (this._initialOptions.isCentered = t.isCentered),
      (this._structTreeParentId = null),
      (this.annotationElementId = t.annotationElementId || null),
      (this.creationDate = t.creationDate || new Date()),
      (this.modificationDate = t.modificationDate || null),
      (this.canAddComment = !0));
    const {
      rotation: e,
      rawDims: { pageWidth: i, pageHeight: s, pageX: n, pageY: r },
    } = this.parent.viewport;
    ((this.rotation = e),
      (this.pageRotation =
        (360 + e - this._uiManager.viewParameters.rotation) % 360),
      (this.pageDimensions = [i, s]),
      (this.pageTranslation = [n, r]));
    const [a, o] = this.parentDimensions;
    ((this.x = t.x / a),
      (this.y = t.y / o),
      (this.isAttachedToDOM = !1),
      (this.deleted = !1));
  }
  updatePageIndex(t) {
    this.pageIndex = t;
  }
  get editorType() {
    return Object.getPrototypeOf(this).constructor._type;
  }
  get mode() {
    return Object.getPrototypeOf(this).constructor._editorType;
  }
  static get isDrawer() {
    return !1;
  }
  static get _defaultLineColor() {
    return E(
      this,
      "_defaultLineColor",
      this._colorManager.getHexCode("CanvasText"),
    );
  }
  static deleteAnnotationElement(t) {
    const e = new zt({
      id: t.parent.getNextId(),
      parent: t.parent,
      uiManager: t._uiManager,
    });
    ((e.annotationElementId = t.annotationElementId),
      (e.deleted = !0),
      e._uiManager.addToAnnotationStorage(e));
  }
  static initialize(t, e) {
    if (
      ((Ut._l10n ??= t),
      (Ut._l10nResizer ||= Object.freeze({
        topLeft: "pdfjs-editor-resizer-top-left",
        topMiddle: "pdfjs-editor-resizer-top-middle",
        topRight: "pdfjs-editor-resizer-top-right",
        middleRight: "pdfjs-editor-resizer-middle-right",
        bottomRight: "pdfjs-editor-resizer-bottom-right",
        bottomMiddle: "pdfjs-editor-resizer-bottom-middle",
        bottomLeft: "pdfjs-editor-resizer-bottom-left",
        middleLeft: "pdfjs-editor-resizer-middle-left",
      })),
      -1 !== Ut._borderLineWidth)
    )
      return;
    const i = getComputedStyle(document.documentElement);
    Ut._borderLineWidth =
      parseFloat(i.getPropertyValue("--outline-width")) || 0;
  }
  static updateDefaultParams(t, e) {}
  static get defaultPropertiesToUpdate() {
    return [];
  }
  static isHandlingMimeForPasting(t) {
    return !1;
  }
  static paste(t, e) {
    y("Not implemented");
  }
  get propertiesToUpdate() {
    return [];
  }
  get _isDraggable() {
    return this.#ui;
  }
  set _isDraggable(t) {
    ((this.#ui = t), this.div?.classList.toggle("draggable", t));
  }
  get uid() {
    return this.annotationElementId || this.id;
  }
  get isEnterHandled() {
    return !0;
  }
  center() {
    const [t, e] = this.pageDimensions;
    switch (this.parentRotation) {
      case 90:
        ((this.x -= (this.height * e) / (2 * t)),
          (this.y += (this.width * t) / (2 * e)));
        break;
      case 180:
        ((this.x += this.width / 2), (this.y += this.height / 2));
        break;
      case 270:
        ((this.x += (this.height * e) / (2 * t)),
          (this.y -= (this.width * t) / (2 * e)));
        break;
      default:
        ((this.x -= this.width / 2), (this.y -= this.height / 2));
    }
    this.fixAndSetPosition();
  }
  addCommands(t) {
    this._uiManager.addCommands(t);
  }
  get currentLayer() {
    return this._uiManager.currentLayer;
  }
  setInBackground() {
    this.div.style.zIndex = 0;
  }
  setInForeground() {
    this.div.style.zIndex = this.#pi;
  }
  setParent(t) {
    (null !== t
      ? ((this.pageIndex = t.pageIndex),
        (this.pageDimensions = t.pageDimensions))
      : (this.#gi(), this.#Ze?.remove(), (this.#Ze = null)),
      (this.parent = t));
  }
  focusin(t) {
    this._focusEventsAllowed &&
      (this.#ii ? (this.#ii = !1) : this.parent.setSelected(this));
  }
  focusout(t) {
    if (!this._focusEventsAllowed) return;
    if (!this.isAttachedToDOM) return;
    const e = t.relatedTarget;
    e?.closest(`#${this.id}`) ||
      (t.preventDefault(),
      this.parent?.isMultipleSelection || this.commitOrRemove());
  }
  commitOrRemove() {
    this.isEmpty() ? this.remove() : this.commit();
  }
  commit() {
    this.isInEditMode() && this.addToAnnotationStorage();
  }
  addToAnnotationStorage() {
    this._uiManager.addToAnnotationStorage(this);
  }
  setAt(t, e, i, s) {
    const [n, r] = this.parentDimensions;
    (([i, s] = this.screenToPageTranslation(i, s)),
      (this.x = (t + i) / n),
      (this.y = (e + s) / r),
      this.fixAndSetPosition());
  }
  _moveAfterPaste(t, e) {
    const [i, s] = this.parentDimensions;
    (this.setAt(t * i, e * s, this.width * i, this.height * s),
      this._onTranslated());
  }
  #mi([t, e], i, s) {
    (([i, s] = this.screenToPageTranslation(i, s)),
      (this.x += i / t),
      (this.y += s / e),
      this._onTranslating(this.x, this.y),
      this.fixAndSetPosition());
  }
  translate(t, e) {
    this.#mi(this.parentDimensions, t, e);
  }
  translateInPage(t, e) {
    ((this.#si ||= [this.x, this.y, this.width, this.height]),
      this.#mi(this.pageDimensions, t, e),
      this.div.scrollIntoView({ block: "nearest" }));
  }
  translationDone() {
    this._onTranslated(this.x, this.y);
  }
  drag(t, e) {
    this.#si ||= [this.x, this.y, this.width, this.height];
    const {
      div: i,
      parentDimensions: [s, n],
    } = this;
    if (
      ((this.x += t / s),
      (this.y += e / n),
      this.parent && (this.x < 0 || this.x > 1 || this.y < 0 || this.y > 1))
    ) {
      const { x: t, y: e } = this.div.getBoundingClientRect();
      this.parent.findNewParent(this, t, e) &&
        ((this.x -= Math.floor(this.x)), (this.y -= Math.floor(this.y)));
    }
    let { x: r, y: a } = this;
    const [o, l] = this.getBaseTranslation();
    ((r += o), (a += l));
    const { style: h } = i;
    ((h.left = `${(100 * r).toFixed(2)}%`),
      (h.top = `${(100 * a).toFixed(2)}%`),
      this._onTranslating(r, a),
      i.scrollIntoView({ block: "nearest" }));
  }
  _onTranslating(t, e) {}
  _onTranslated(t, e) {}
  get _hasBeenMoved() {
    return !!this.#si && (this.#si[0] !== this.x || this.#si[1] !== this.y);
  }
  get _hasBeenResized() {
    return (
      !!this.#si && (this.#si[2] !== this.width || this.#si[3] !== this.height)
    );
  }
  getBaseTranslation() {
    const [t, e] = this.parentDimensions,
      { _borderLineWidth: i } = Ut,
      s = i / t,
      n = i / e;
    switch (this.rotation) {
      case 90:
        return [-s, n];
      case 180:
        return [s, n];
      case 270:
        return [s, -n];
      default:
        return [-s, -n];
    }
  }
  get _mustFixPosition() {
    return !0;
  }
  fixAndSetPosition(t = this.rotation) {
    const {
      div: { style: e },
      pageDimensions: [i, s],
    } = this;
    let { x: n, y: r, width: a, height: o } = this;
    if (((a *= i), (o *= s), (n *= i), (r *= s), this._mustFixPosition))
      switch (t) {
        case 0:
          ((n = V(n, 0, i - a)), (r = V(r, 0, s - o)));
          break;
        case 90:
          ((n = V(n, 0, i - o)), (r = V(r, a, s)));
          break;
        case 180:
          ((n = V(n, a, i)), (r = V(r, o, s)));
          break;
        case 270:
          ((n = V(n, o, i)), (r = V(r, 0, s - a)));
      }
    ((this.x = n /= i), (this.y = r /= s));
    const [l, h] = this.getBaseTranslation();
    ((n += l),
      (r += h),
      (e.left = `${(100 * n).toFixed(2)}%`),
      (e.top = `${(100 * r).toFixed(2)}%`),
      this.moveInDOM());
  }
  static #fi(t, e, i) {
    switch (i) {
      case 90:
        return [e, -t];
      case 180:
        return [-t, -e];
      case 270:
        return [-e, t];
      default:
        return [t, e];
    }
  }
  screenToPageTranslation(t, e) {
    return Ut.#fi(t, e, this.parentRotation);
  }
  pageTranslationToScreen(t, e) {
    return Ut.#fi(t, e, 360 - this.parentRotation);
  }
  #bi(t) {
    switch (t) {
      case 90: {
        const [t, e] = this.pageDimensions;
        return [0, -t / e, e / t, 0];
      }
      case 180:
        return [-1, 0, 0, -1];
      case 270: {
        const [t, e] = this.pageDimensions;
        return [0, t / e, -e / t, 0];
      }
      default:
        return [1, 0, 0, 1];
    }
  }
  get parentScale() {
    return this._uiManager.viewParameters.realScale;
  }
  get parentRotation() {
    return (this._uiManager.viewParameters.rotation + this.pageRotation) % 360;
  }
  get parentDimensions() {
    const {
      parentScale: t,
      pageDimensions: [e, i],
    } = this;
    return [e * t, i * t];
  }
  setDims() {
    const {
      div: { style: t },
      width: e,
      height: i,
    } = this;
    ((t.width = `${(100 * e).toFixed(2)}%`),
      (t.height = `${(100 * i).toFixed(2)}%`));
  }
  getInitialTranslation() {
    return [0, 0];
  }
  #vi() {
    if (this.#Ye) return;
    ((this.#Ye = document.createElement("div")),
      this.#Ye.classList.add("resizers"));
    const t = this._willKeepAspectRatio
        ? ["topLeft", "topRight", "bottomRight", "bottomLeft"]
        : [
            "topLeft",
            "topMiddle",
            "topRight",
            "middleRight",
            "bottomRight",
            "bottomMiddle",
            "bottomLeft",
            "middleLeft",
          ],
      e = this._uiManager._signal;
    for (const i of t) {
      const t = document.createElement("div");
      (this.#Ye.append(t),
        t.classList.add("resizer", i),
        t.setAttribute("data-resizer-name", i),
        t.addEventListener("pointerdown", this.#yi.bind(this, i), {
          signal: e,
        }),
        t.addEventListener("contextmenu", nt, { signal: e }),
        (t.tabIndex = -1));
    }
    this.div.prepend(this.#Ye);
  }
  #yi(t, e) {
    e.preventDefault();
    const { isMac: i } = R.platform;
    if (0 !== e.button || (e.ctrlKey && i)) return;
    this.#y?.toggle(!1);
    const s = this._isDraggable;
    ((this._isDraggable = !1), (this.#Je = [e.screenX, e.screenY]));
    const n = new AbortController(),
      r = this._uiManager.combinedSignal(n);
    (this.parent.togglePointerEvents(!1),
      window.addEventListener("pointermove", this.#wi.bind(this, t), {
        passive: !0,
        capture: !0,
        signal: r,
      }),
      window.addEventListener("touchmove", rt, { passive: !1, signal: r }),
      window.addEventListener("contextmenu", nt, { signal: r }),
      (this.#Qe = {
        savedX: this.x,
        savedY: this.y,
        savedWidth: this.width,
        savedHeight: this.height,
      }));
    const a = this.parent.div.style.cursor,
      o = this.div.style.cursor;
    this.div.style.cursor = this.parent.div.style.cursor =
      window.getComputedStyle(e.target).cursor;
    const l = () => {
      (n.abort(),
        this.parent.togglePointerEvents(!0),
        this.#y?.toggle(!0),
        (this._isDraggable = s),
        (this.parent.div.style.cursor = a),
        (this.div.style.cursor = o),
        this.#Ai());
    };
    (window.addEventListener("pointerup", l, { signal: r }),
      window.addEventListener("blur", l, { signal: r }));
  }
  #xi(t, e, i, s) {
    ((this.width = i),
      (this.height = s),
      (this.x = t),
      (this.y = e),
      this.setDims(),
      this.fixAndSetPosition(),
      this._onResized());
  }
  _onResized() {}
  #Ai() {
    if (!this.#Qe) return;
    const { savedX: t, savedY: e, savedWidth: i, savedHeight: s } = this.#Qe;
    this.#Qe = null;
    const n = this.x,
      r = this.y,
      a = this.width,
      o = this.height;
    (n === t && r === e && a === i && o === s) ||
      this.addCommands({
        cmd: this.#xi.bind(this, n, r, a, o),
        undo: this.#xi.bind(this, t, e, i, s),
        mustExec: !0,
      });
  }
  static _round(t) {
    return Math.round(1e4 * t) / 1e4;
  }
  #wi(t, e) {
    const [i, s] = this.parentDimensions,
      n = this.x,
      r = this.y,
      a = this.width,
      o = this.height,
      l = Ut.MIN_SIZE / i,
      h = Ut.MIN_SIZE / s,
      c = this.#bi(this.rotation),
      d = (t, e) => [c[0] * t + c[2] * e, c[1] * t + c[3] * e],
      u = this.#bi(360 - this.rotation);
    let p,
      g,
      m = !1,
      f = !1;
    switch (t) {
      case "topLeft":
        ((m = !0), (p = (t, e) => [0, 0]), (g = (t, e) => [t, e]));
        break;
      case "topMiddle":
        ((p = (t, e) => [t / 2, 0]), (g = (t, e) => [t / 2, e]));
        break;
      case "topRight":
        ((m = !0), (p = (t, e) => [t, 0]), (g = (t, e) => [0, e]));
        break;
      case "middleRight":
        ((f = !0), (p = (t, e) => [t, e / 2]), (g = (t, e) => [0, e / 2]));
        break;
      case "bottomRight":
        ((m = !0), (p = (t, e) => [t, e]), (g = (t, e) => [0, 0]));
        break;
      case "bottomMiddle":
        ((p = (t, e) => [t / 2, e]), (g = (t, e) => [t / 2, 0]));
        break;
      case "bottomLeft":
        ((m = !0), (p = (t, e) => [0, e]), (g = (t, e) => [t, 0]));
        break;
      case "middleLeft":
        ((f = !0), (p = (t, e) => [0, e / 2]), (g = (t, e) => [t, e / 2]));
    }
    const b = p(a, o),
      v = g(a, o);
    let y = d(...v);
    const w = Ut._round(n + y[0]),
      A = Ut._round(r + y[1]);
    let x,
      S,
      E = 1,
      C = 1;
    if (e.fromKeyboard) ({ deltaX: x, deltaY: S } = e);
    else {
      const { screenX: t, screenY: i } = e,
        [s, n] = this.#Je;
      (([x, S] = this.screenToPageTranslation(t - s, i - n)),
        (this.#Je[0] = t),
        (this.#Je[1] = i));
    }
    var _, T;
    if (
      (([x, S] =
        ((_ = x / i), (T = S / s), [u[0] * _ + u[2] * T, u[1] * _ + u[3] * T])),
      m)
    ) {
      const t = Math.hypot(a, o);
      E = C = Math.max(
        Math.min(
          Math.hypot(v[0] - b[0] - x, v[1] - b[1] - S) / t,
          1 / a,
          1 / o,
        ),
        l / a,
        h / o,
      );
    } else
      f
        ? (E = V(Math.abs(v[0] - b[0] - x), l, 1) / a)
        : (C = V(Math.abs(v[1] - b[1] - S), h, 1) / o);
    const M = Ut._round(a * E),
      D = Ut._round(o * C);
    y = d(...g(M, D));
    const P = w - y[0],
      k = A - y[1];
    ((this.#si ||= [this.x, this.y, this.width, this.height]),
      (this.width = M),
      (this.height = D),
      (this.x = P),
      (this.y = k),
      this.setDims(),
      this.fixAndSetPosition(),
      this._onResizing());
  }
  _onResizing() {}
  altTextFinish() {
    this.#y?.finish();
  }
  get toolbarButtons() {
    return null;
  }
  async addEditToolbar() {
    if (this._editToolbar || this.#ri) return this._editToolbar;
    ((this._editToolbar = new _t(this)),
      this.div.append(this._editToolbar.render()));
    const { toolbarButtons: t } = this;
    if (t) for (const [e, i] of t) await this._editToolbar.addButton(e, i);
    return (
      this.hasComment ||
        this._editToolbar.addButton("comment", this.addCommentButton()),
      this._editToolbar.addButton("delete"),
      this._editToolbar
    );
  }
  addCommentButtonInToolbar() {
    this._editToolbar?.addButtonBefore(
      "comment",
      this.addCommentButton(),
      ".deleteButton",
    );
  }
  removeCommentButtonFromToolbar() {
    this._editToolbar?.removeButton("comment");
  }
  removeEditToolbar() {
    (this._editToolbar?.remove(),
      (this._editToolbar = null),
      this.#y?.destroy());
  }
  addContainer(t) {
    const e = this._editToolbar?.div;
    e ? e.before(t) : this.div.append(t);
  }
  getClientDimensions() {
    return this.div.getBoundingClientRect();
  }
  createAltText() {
    return (
      this.#y ||
        (Lt.initialize(Ut._l10n),
        (this.#y = new Lt(this)),
        this.#We && ((this.#y.data = this.#We), (this.#We = null))),
      this.#y
    );
  }
  get altTextData() {
    return this.#y?.data;
  }
  set altTextData(t) {
    this.#y && (this.#y.data = t);
  }
  get guessedAltText() {
    return this.#y?.guessedText;
  }
  async setGuessedAltText(t) {
    await this.#y?.setGuessedText(t);
  }
  serializeAltText(t) {
    return this.#y?.serialize(t);
  }
  hasAltText() {
    return !!this.#y && !this.#y.isEmpty();
  }
  hasAltTextData() {
    return this.#y?.hasData() ?? !1;
  }
  focusCommentButton() {
    this.#w?.focusButton();
  }
  addCommentButton() {
    return this.canAddComment ? (this.#w ||= new Ot(this)) : null;
  }
  addStandaloneCommentButton() {
    this._uiManager.hasCommentManager() &&
      (this.#xe
        ? this._uiManager.isEditingMode() && this.#xe.classList.remove("hidden")
        : this.hasComment &&
          ((this.#xe = this.#w.renderForStandalone()),
          this.div.append(this.#xe)));
  }
  removeStandaloneCommentButton() {
    (this.#w.removeStandaloneCommentButton(), (this.#xe = null));
  }
  hideStandaloneCommentButton() {
    this.#xe?.classList.add("hidden");
  }
  get comment() {
    if (!this.#w) return null;
    const {
      data: { richText: t, text: e, date: i, deleted: s },
    } = this.#w;
    return {
      text: e,
      richText: t,
      date: i,
      deleted: s,
      color: this.getNonHCMColor(),
      opacity: this.opacity ?? 1,
    };
  }
  set comment(t) {
    ((this.#w ||= new Ot(this)),
      "object" == typeof t && null !== t
        ? this.#w.restoreData(t)
        : (this.#w.data = t),
      this.hasComment
        ? (this.removeCommentButtonFromToolbar(),
          this.addStandaloneCommentButton(),
          this._uiManager.updateComment(this))
        : (this.addCommentButtonInToolbar(),
          this.removeStandaloneCommentButton(),
          this._uiManager.removeComment(this)));
  }
  setCommentData({ comment: t, popupRef: e, richText: i }) {
    if (!e) return;
    if (
      ((this.#w ||= new Ot(this)),
      this.#w.setInitialText(t, i),
      !this.annotationElementId)
    )
      return;
    const s = this._uiManager.getAndRemoveDataFromAnnotationStorage(
      this.annotationElementId,
    );
    s && this.updateFromAnnotationLayer(s);
  }
  get hasEditedComment() {
    return this.#w?.hasBeenEdited();
  }
  get hasDeletedComment() {
    return this.#w?.isDeleted();
  }
  get hasComment() {
    return !!this.#w && !this.#w.isEmpty() && !this.#w.isDeleted();
  }
  async editComment(t) {
    ((this.#w ||= new Ot(this)), this.#w.edit(t));
  }
  toggleComment(t, e = void 0) {
    this.hasComment && this._uiManager.toggleComment(this, t, e);
  }
  setSelectedCommentButton(t) {
    this.#w.setSelectedButton(t);
  }
  addComment(t) {
    if (this.hasEditedComment) {
      const e = 180,
        i = 100,
        [, , , s] = t.rect,
        [n] = this.pageDimensions,
        [r] = this.pageTranslation,
        a = r + n + 1,
        o = s - i,
        l = a + e;
      t.popup = {
        contents: this.comment.text,
        deleted: this.comment.deleted,
        rect: [a, o, l, s],
      };
    }
  }
  updateFromAnnotationLayer({ popup: { contents: t, deleted: e } }) {
    this.#w.data = e ? null : t;
  }
  get parentBoundingClientRect() {
    return this.parent.boundingClientRect;
  }
  render() {
    const t = (this.div = document.createElement("div"));
    (t.setAttribute("data-editor-rotation", (360 - this.rotation) % 360),
      (t.className = this.name),
      t.setAttribute("id", this.id),
      (t.tabIndex = this.#Xe ? -1 : 0),
      t.setAttribute("role", "application"),
      this.defaultL10nId && t.setAttribute("data-l10n-id", this.defaultL10nId),
      this._isVisible || t.classList.add("hidden"),
      this.setInForeground(),
      this.#Si());
    const [e, i] = this.parentDimensions;
    this.parentRotation % 180 != 0 &&
      ((t.style.maxWidth = `${((100 * i) / e).toFixed(2)}%`),
      (t.style.maxHeight = `${((100 * e) / i).toFixed(2)}%`));
    const [s, n] = this.getInitialTranslation();
    return (
      this.translate(s, n),
      Mt(this, t, ["keydown", "pointerdown", "dblclick"]),
      this.isResizable &&
        this._uiManager._supportsPinchToZoom &&
        (this.#di ||= new Nt({
          container: t,
          isPinchingDisabled: () => !this.isSelected,
          onPinchStart: this.#Ei.bind(this),
          onPinching: this.#Ci.bind(this),
          onPinchEnd: this.#_i.bind(this),
          signal: this._uiManager._signal,
        })),
      this.addStandaloneCommentButton(),
      this._uiManager._editorUndoBar?.hide(),
      t
    );
  }
  #Ei() {
    ((this.#Qe = {
      savedX: this.x,
      savedY: this.y,
      savedWidth: this.width,
      savedHeight: this.height,
    }),
      this.#y?.toggle(!1),
      this.parent.togglePointerEvents(!1));
  }
  #Ci(t, e, i) {
    let s = (i / e) * 0.7 + 1 - 0.7;
    if (1 === s) return;
    const n = this.#bi(this.rotation),
      r = (t, e) => [n[0] * t + n[2] * e, n[1] * t + n[3] * e],
      [a, o] = this.parentDimensions,
      l = this.x,
      h = this.y,
      c = this.width,
      d = this.height,
      u = Ut.MIN_SIZE / a,
      p = Ut.MIN_SIZE / o;
    s = Math.max(Math.min(s, 1 / c, 1 / d), u / c, p / d);
    const g = Ut._round(c * s),
      m = Ut._round(d * s);
    if (g === c && m === d) return;
    this.#si ||= [l, h, c, d];
    const f = r(c / 2, d / 2),
      b = Ut._round(l + f[0]),
      v = Ut._round(h + f[1]),
      y = r(g / 2, m / 2);
    ((this.x = b - y[0]),
      (this.y = v - y[1]),
      (this.width = g),
      (this.height = m),
      this.setDims(),
      this.fixAndSetPosition(),
      this._onResizing());
  }
  #_i() {
    (this.#y?.toggle(!0), this.parent.togglePointerEvents(!0), this.#Ai());
  }
  pointerdown(t) {
    const { isMac: e } = R.platform;
    0 !== t.button || (t.ctrlKey && e)
      ? t.preventDefault()
      : ((this.#ii = !0), this._isDraggable ? this.#Ti(t) : this.#Mi(t));
  }
  #Mi(t) {
    const { isMac: e } = R.platform;
    (t.ctrlKey && !e) || t.shiftKey || (t.metaKey && e)
      ? this.parent.toggleSelected(this)
      : this.parent.setSelected(this);
  }
  #Ti(t) {
    const { isSelected: e } = this;
    this._uiManager.setUpDragSession();
    let i = !1;
    const s = new AbortController(),
      n = this._uiManager.combinedSignal(s),
      r = { capture: !0, passive: !1, signal: n },
      a = (t) => {
        (s.abort(),
          (this.#qe = null),
          (this.#ii = !1),
          this._uiManager.endDragSession() || this.#Mi(t),
          i && this._onStopDragging());
      };
    e &&
      ((this.#li = t.clientX),
      (this.#hi = t.clientY),
      (this.#qe = t.pointerId),
      (this.#Ke = t.pointerType),
      window.addEventListener(
        "pointermove",
        (t) => {
          i ||
            ((i = !0),
            this._uiManager.toggleComment(this, !0, !1),
            this._onStartDragging());
          const { clientX: e, clientY: s, pointerId: n } = t;
          if (n !== this.#qe) return void rt(t);
          const [r, a] = this.screenToPageTranslation(
            e - this.#li,
            s - this.#hi,
          );
          ((this.#li = e),
            (this.#hi = s),
            this._uiManager.dragSelectedEditors(r, a));
        },
        r,
      ),
      window.addEventListener("touchmove", rt, r),
      window.addEventListener(
        "pointerdown",
        (t) => {
          (t.pointerType === this.#Ke && (this.#di || t.isPrimary) && a(t),
            rt(t));
        },
        r,
      ));
    const o = (t) => {
      this.#qe && this.#qe !== t.pointerId ? rt(t) : a(t);
    };
    (window.addEventListener("pointerup", o, { signal: n }),
      window.addEventListener("blur", o, { signal: n }));
  }
  _onStartDragging() {}
  _onStopDragging() {}
  moveInDOM() {
    (this.#oi && clearTimeout(this.#oi),
      (this.#oi = setTimeout(() => {
        ((this.#oi = null), this.parent?.moveEditorInDOM(this));
      }, 0)));
  }
  _setParentAndPosition(t, e, i) {
    (t.changeParent(this),
      (this.x = e),
      (this.y = i),
      this.fixAndSetPosition(),
      this._onTranslated());
  }
  getRect(t, e, i = this.rotation) {
    const s = this.parentScale,
      [n, r] = this.pageDimensions,
      [a, o] = this.pageTranslation,
      l = t / s,
      h = e / s,
      c = this.x * n,
      d = this.y * r,
      u = this.width * n,
      p = this.height * r;
    switch (i) {
      case 0:
        return [c + l + a, r - d - h - p + o, c + l + u + a, r - d - h + o];
      case 90:
        return [c + h + a, r - d + l + o, c + h + p + a, r - d + l + u + o];
      case 180:
        return [c - l - u + a, r - d + h + o, c - l + a, r - d + h + p + o];
      case 270:
        return [c - h - p + a, r - d - l - u + o, c - h + a, r - d - l + o];
      default:
        throw new Error("Invalid rotation");
    }
  }
  getRectInCurrentCoords(t, e) {
    const [i, s, n, r] = t,
      a = n - i,
      o = r - s;
    switch (this.rotation) {
      case 0:
        return [i, e - r, a, o];
      case 90:
        return [i, e - s, o, a];
      case 180:
        return [n, e - s, a, o];
      case 270:
        return [n, e - r, o, a];
      default:
        throw new Error("Invalid rotation");
    }
  }
  getPDFRect() {
    return this.getRect(0, 0);
  }
  getNonHCMColor() {
    return (
      this.color &&
      Ut._colorManager.convert(this._uiManager.getNonHCMColor(this.color))
    );
  }
  onUpdatedColor() {
    this.#w?.onUpdatedColor();
  }
  getData() {
    const {
      comment: {
        text: t,
        color: e,
        date: i,
        opacity: s,
        deleted: n,
        richText: r,
      },
      uid: a,
      pageIndex: o,
      creationDate: l,
      modificationDate: h,
    } = this;
    return {
      id: a,
      pageIndex: o,
      rect: this.getPDFRect(),
      richText: r,
      contentsObj: { str: t },
      creationDate: l,
      modificationDate: i || h,
      popupRef: !n,
      color: e,
      opacity: s,
    };
  }
  onceAdded(t) {}
  isEmpty() {
    return !1;
  }
  enableEditMode() {
    return (
      !this.isInEditMode() &&
      (this.parent.setEditingState(!1), (this.#ri = !0), !0)
    );
  }
  disableEditMode() {
    return (
      !!this.isInEditMode() &&
      (this.parent.setEditingState(!0), (this.#ri = !1), !0)
    );
  }
  isInEditMode() {
    return this.#ri;
  }
  shouldGetKeyboardEvents() {
    return this.#ai;
  }
  needsToBeRebuilt() {
    return this.div && !this.isAttachedToDOM;
  }
  get isOnScreen() {
    const { top: t, left: e, bottom: i, right: s } = this.getClientDimensions(),
      { innerHeight: n, innerWidth: r } = window;
    return e < r && s > 0 && t < n && i > 0;
  }
  #Si() {
    if (this.#ti || !this.div) return;
    this.#ti = new AbortController();
    const t = this._uiManager.combinedSignal(this.#ti);
    (this.div.addEventListener("focusin", this.focusin.bind(this), {
      signal: t,
    }),
      this.div.addEventListener("focusout", this.focusout.bind(this), {
        signal: t,
      }));
  }
  rebuild() {
    this.#Si();
  }
  rotate(t) {}
  resize() {}
  serializeDeleted() {
    return {
      id: this.annotationElementId,
      deleted: !0,
      pageIndex: this.pageIndex,
      popupRef: this._initialData?.popupRef || "",
    };
  }
  serialize(t = !1, e = null) {
    return {
      annotationType: this.mode,
      pageIndex: this.pageIndex,
      rect: this.getPDFRect(),
      rotation: this.rotation,
      structTreeParentId: this._structTreeParentId,
      popupRef: this._initialData?.popupRef || "",
    };
  }
  static async deserialize(t, e, i) {
    const s = new this.prototype.constructor({
      parent: e,
      id: e.getNextId(),
      uiManager: i,
      annotationElementId: t.annotationElementId,
      creationDate: t.creationDate,
      modificationDate: t.modificationDate,
    });
    ((s.rotation = t.rotation),
      (s.#We = t.accessibilityData),
      (s._isCopy = t.isCopy || !1));
    const [n, r] = s.pageDimensions,
      [a, o, l, h] = s.getRectInCurrentCoords(t.rect, r);
    return (
      (s.x = a / n),
      (s.y = o / r),
      (s.width = l / n),
      (s.height = h / r),
      s
    );
  }
  get hasBeenModified() {
    return (
      !!this.annotationElementId && (this.deleted || null !== this.serialize())
    );
  }
  remove() {
    if (
      (this.#ti?.abort(),
      (this.#ti = null),
      this.isEmpty() || this.commit(),
      this.parent
        ? this.parent.remove(this)
        : this._uiManager.removeEditor(this),
      this.hideCommentPopup(),
      this.#oi && (clearTimeout(this.#oi), (this.#oi = null)),
      this.#gi(),
      this.removeEditToolbar(),
      this.#ci)
    ) {
      for (const t of this.#ci.values()) clearTimeout(t);
      this.#ci = null;
    }
    ((this.parent = null),
      this.#di?.destroy(),
      (this.#di = null),
      this.#Ze?.remove(),
      (this.#Ze = null));
  }
  get isResizable() {
    return !1;
  }
  makeResizable() {
    this.isResizable && (this.#vi(), this.#Ye.classList.remove("hidden"));
  }
  get toolbarPosition() {
    return null;
  }
  get commentButtonPosition() {
    return "ltr" === this._uiManager.direction ? [1, 0] : [0, 0];
  }
  get commentButtonPositionInPage() {
    const {
        commentButtonPosition: [t, e],
      } = this,
      [i, s, n, r] = this.getPDFRect();
    return [Ut._round(i + (n - i) * t), Ut._round(s + (r - s) * (1 - e))];
  }
  get commentButtonColor() {
    return this._uiManager.makeCommentColor(
      this.getNonHCMColor(),
      this.opacity,
    );
  }
  get commentPopupPosition() {
    return this.#w.commentPopupPositionInLayer;
  }
  set commentPopupPosition(t) {
    this.#w.commentPopupPositionInLayer = t;
  }
  hasDefaultPopupPosition() {
    return this.#w.hasDefaultPopupPosition();
  }
  get commentButtonWidth() {
    return this.#w.commentButtonWidth;
  }
  get elementBeforePopup() {
    return this.div;
  }
  setCommentButtonStates(t) {
    this.#w?.setCommentButtonStates(t);
  }
  keydown(t) {
    if (!this.isResizable || t.target !== this.div || "Enter" !== t.key) return;
    (this._uiManager.setSelected(this),
      (this.#Qe = {
        savedX: this.x,
        savedY: this.y,
        savedWidth: this.width,
        savedHeight: this.height,
      }));
    const e = this.#Ye.children;
    if (!this.#$e) {
      this.#$e = Array.from(e);
      const t = this.#Di.bind(this),
        i = this.#Pi.bind(this),
        s = this._uiManager._signal;
      for (const e of this.#$e) {
        const n = e.getAttribute("data-resizer-name");
        (e.setAttribute("role", "spinbutton"),
          e.addEventListener("keydown", t, { signal: s }),
          e.addEventListener("blur", i, { signal: s }),
          e.addEventListener("focus", this.#ki.bind(this, n), { signal: s }),
          e.setAttribute("data-l10n-id", Ut._l10nResizer[n]));
      }
    }
    const i = this.#$e[0];
    let s = 0;
    for (const r of e) {
      if (r === i) break;
      s++;
    }
    const n =
      (((360 - this.rotation + this.parentRotation) % 360) / 90) *
      (this.#$e.length / 4);
    if (n !== s) {
      if (n < s)
        for (let e = 0; e < s - n; e++)
          this.#Ye.append(this.#Ye.firstElementChild);
      else if (n > s)
        for (let e = 0; e < n - s; e++)
          this.#Ye.firstElementChild.before(this.#Ye.lastElementChild);
      let t = 0;
      for (const i of e) {
        const e = this.#$e[t++].getAttribute("data-resizer-name");
        i.setAttribute("data-l10n-id", Ut._l10nResizer[e]);
      }
    }
    (this.#Ii(0),
      (this.#ai = !0),
      this.#Ye.firstElementChild.focus({ focusVisible: !0 }),
      t.preventDefault(),
      t.stopImmediatePropagation());
  }
  #Di(t) {
    Ut._resizerKeyboardManager.exec(this, t);
  }
  #Pi(t) {
    this.#ai && t.relatedTarget?.parentNode !== this.#Ye && this.#gi();
  }
  #ki(t) {
    this.#ei = this.#ai ? t : "";
  }
  #Ii(t) {
    if (this.#$e) for (const e of this.#$e) e.tabIndex = t;
  }
  _resizeWithKeyboard(t, e) {
    this.#ai && this.#wi(this.#ei, { deltaX: t, deltaY: e, fromKeyboard: !0 });
  }
  #gi() {
    ((this.#ai = !1), this.#Ii(-1), this.#Ai());
  }
  _stopResizingWithKeyboard() {
    (this.#gi(), this.div.focus());
  }
  select() {
    this.isSelected && this._editToolbar
      ? this._editToolbar.show()
      : ((this.isSelected = !0),
        this.makeResizable(),
        this.div?.classList.add("selectedEditor"),
        this._editToolbar
          ? (this._editToolbar?.show(), this.#y?.toggleAltTextBadge(!1))
          : this.addEditToolbar().then(() => {
              this.div?.classList.contains("selectedEditor") &&
                this._editToolbar?.show();
            }));
  }
  focus() {
    this.div &&
      !this.div.contains(document.activeElement) &&
      setTimeout(() => this.div?.focus({ preventScroll: !0 }), 0);
  }
  unselect() {
    this.isSelected &&
      ((this.isSelected = !1),
      this.#Ye?.classList.add("hidden"),
      this.div?.classList.remove("selectedEditor"),
      this.div?.contains(document.activeElement) &&
        this._uiManager.currentLayer.div.focus({ preventScroll: !0 }),
      this._editToolbar?.hide(),
      this.#y?.toggleAltTextBadge(!0),
      this.hideCommentPopup());
  }
  hideCommentPopup() {
    this.hasComment && this._uiManager.toggleComment(null);
  }
  updateParams(t, e) {}
  disableEditing() {}
  enableEditing() {}
  get canChangeContent() {
    return !1;
  }
  enterInEditMode() {
    this.canChangeContent && (this.enableEditMode(), this.div.focus());
  }
  dblclick(t) {
    "BUTTON" !== t.target.nodeName &&
      (this.enterInEditMode(),
      this.parent.updateToolbar({
        mode: this.constructor._editorType,
        editId: this.uid,
      }));
  }
  getElementForAltText() {
    return this.div;
  }
  get contentDiv() {
    return this.div;
  }
  get isEditing() {
    return this.#ni;
  }
  set isEditing(t) {
    ((this.#ni = t),
      this.parent &&
        (t
          ? (this.parent.setSelected(this), this.parent.setActiveEditor(this))
          : this.parent.setActiveEditor(null)));
  }
  static get MIN_SIZE() {
    return 16;
  }
  static canCreateNewEmptyEditor() {
    return !0;
  }
  get telemetryInitialData() {
    return { action: "added" };
  }
  get telemetryFinalData() {
    return null;
  }
  _reportTelemetry(t, e = !1) {
    if (e) {
      this.#ci ||= new Map();
      const { action: e } = t;
      let i = this.#ci.get(e);
      return (
        i && clearTimeout(i),
        (i = setTimeout(() => {
          (this._reportTelemetry(t),
            this.#ci.delete(e),
            0 === this.#ci.size && (this.#ci = null));
        }, Ut._telemetryTimeout)),
        void this.#ci.set(e, i)
      );
    }
    ((t.type ||= this.editorType),
      this._uiManager._eventBus.dispatch("reporttelemetry", {
        source: this,
        details: { type: "editing", data: t },
      }));
  }
  show(t = this._isVisible) {
    (this.div.classList.toggle("hidden", !t), (this._isVisible = t));
  }
  enable() {
    (this.div && (this.div.tabIndex = 0), (this.#Xe = !1));
  }
  disable() {
    (this.div && (this.div.tabIndex = -1), (this.#Xe = !0));
  }
  updateFakeAnnotationElement(t) {
    if (this.#Ze || this.deleted)
      return this.deleted
        ? (this.#Ze.remove(), void (this.#Ze = null))
        : void (
            (this.hasEditedComment ||
              this._hasBeenMoved ||
              this._hasBeenResized) &&
            this.#Ze.updateEdited({
              rect: this.getPDFRect(),
              popup: this.comment,
            })
          );
    this.#Ze = t.addFakeAnnotation(this);
  }
  renderAnnotationElement(t) {
    if (this.deleted) return (t.hide(), null);
    let e = t.container.querySelector(".annotationContent");
    if (e) {
      if ("CANVAS" === e.nodeName) {
        const t = e;
        ((e = document.createElement("div")),
          e.classList.add("annotationContent", this.editorType),
          t.before(e));
      }
    } else
      ((e = document.createElement("div")),
        e.classList.add("annotationContent", this.editorType),
        t.container.prepend(e));
    return e;
  }
  resetAnnotationElement(t) {
    const { firstElementChild: e } = t.container;
    "DIV" === e?.nodeName &&
      e.classList.contains("annotationContent") &&
      e.remove();
  }
}
class zt extends Ut {
  constructor(t) {
    (super(t),
      (this.annotationElementId = t.annotationElementId),
      (this.deleted = !0));
  }
  serialize() {
    return this.serializeDeleted();
  }
}
const Ht = 3285377520,
  jt = 4294901760,
  Gt = 65535;
class Vt {
  constructor(t) {
    ((this.h1 = t ? 4294967295 & t : Ht), (this.h2 = t ? 4294967295 & t : Ht));
  }
  update(t) {
    let e, i;
    if ("string" == typeof t) {
      ((e = new Uint8Array(2 * t.length)), (i = 0));
      for (let s = 0, n = t.length; s < n; s++) {
        const n = t.charCodeAt(s);
        n <= 255 ? (e[i++] = n) : ((e[i++] = n >>> 8), (e[i++] = 255 & n));
      }
    } else {
      if (!ArrayBuffer.isView(t))
        throw new Error("Invalid data format, must be a string or TypedArray.");
      ((e = t.slice()), (i = e.byteLength));
    }
    const s = i >> 2,
      n = i - 4 * s,
      r = new Uint32Array(e.buffer, 0, s);
    let a = 0,
      o = 0,
      l = this.h1,
      h = this.h2;
    const c = 3432918353,
      d = 461845907,
      u = 11601,
      p = 13715;
    for (let g = 0; g < s; g++)
      1 & g
        ? ((a = r[g]),
          (a = ((a * c) & jt) | ((a * u) & Gt)),
          (a = (a << 15) | (a >>> 17)),
          (a = ((a * d) & jt) | ((a * p) & Gt)),
          (l ^= a),
          (l = (l << 13) | (l >>> 19)),
          (l = 5 * l + 3864292196))
        : ((o = r[g]),
          (o = ((o * c) & jt) | ((o * u) & Gt)),
          (o = (o << 15) | (o >>> 17)),
          (o = ((o * d) & jt) | ((o * p) & Gt)),
          (h ^= o),
          (h = (h << 13) | (h >>> 19)),
          (h = 5 * h + 3864292196));
    switch (((a = 0), n)) {
      case 3:
        a ^= e[4 * s + 2] << 16;
      case 2:
        a ^= e[4 * s + 1] << 8;
      case 1:
        ((a ^= e[4 * s]),
          (a = ((a * c) & jt) | ((a * u) & Gt)),
          (a = (a << 15) | (a >>> 17)),
          (a = ((a * d) & jt) | ((a * p) & Gt)),
          1 & s ? (l ^= a) : (h ^= a));
    }
    ((this.h1 = l), (this.h2 = h));
  }
  hexdigest() {
    let t = this.h1,
      e = this.h2;
    return (
      (t ^= e >>> 1),
      (t = ((3981806797 * t) & jt) | ((36045 * t) & Gt)),
      (e =
        ((4283543511 * e) & jt) |
        (((2950163797 * ((e << 16) | (t >>> 16))) & jt) >>> 16)),
      (t ^= e >>> 1),
      (t = ((444984403 * t) & jt) | ((60499 * t) & Gt)),
      (e =
        ((3301882366 * e) & jt) |
        (((3120437893 * ((e << 16) | (t >>> 16))) & jt) >>> 16)),
      (t ^= e >>> 1),
      (t >>> 0).toString(16).padStart(8, "0") +
        (e >>> 0).toString(16).padStart(8, "0")
    );
  }
}
const Wt = Object.freeze({ map: null, hash: "", transfer: void 0 });
class $t {
  #Ri = !1;
  #Bi = null;
  #Fi = null;
  #Li = new Map();
  onSetModified = null;
  onResetModified = null;
  onAnnotationEditor = null;
  getValue(t, e) {
    const i = this.#Li.get(t);
    return void 0 === i ? e : Object.assign(e, i);
  }
  getRawValue(t) {
    return this.#Li.get(t);
  }
  remove(t) {
    const e = this.#Li.get(t);
    if (
      void 0 !== e &&
      (e instanceof Ut && this.#Fi.delete(e.annotationElementId),
      this.#Li.delete(t),
      0 === this.#Li.size && this.resetModified(),
      "function" == typeof this.onAnnotationEditor)
    ) {
      for (const t of this.#Li.values()) if (t instanceof Ut) return;
      this.onAnnotationEditor(null);
    }
  }
  setValue(t, e) {
    const i = this.#Li.get(t);
    let s = !1;
    if (void 0 !== i)
      for (const [n, r] of Object.entries(e))
        i[n] !== r && ((s = !0), (i[n] = r));
    else ((s = !0), this.#Li.set(t, e));
    (s && this.#Oi(),
      e instanceof Ut &&
        ((this.#Fi ||= new Map()).set(e.annotationElementId, e),
        "function" == typeof this.onAnnotationEditor &&
          this.onAnnotationEditor(e.constructor._type)));
  }
  has(t) {
    return this.#Li.has(t);
  }
  get size() {
    return this.#Li.size;
  }
  #Oi() {
    this.#Ri ||
      ((this.#Ri = !0),
      "function" == typeof this.onSetModified && this.onSetModified());
  }
  resetModified() {
    this.#Ri &&
      ((this.#Ri = !1),
      "function" == typeof this.onResetModified && this.onResetModified());
  }
  get print() {
    return new Xt(this);
  }
  get serializable() {
    if (0 === this.#Li.size) return Wt;
    const t = new Map(),
      e = new Vt(),
      i = [],
      s = Object.create(null);
    let n = !1;
    for (const [r, a] of this.#Li) {
      const i = a instanceof Ut ? a.serialize(!1, s) : a;
      (a.page && ((a.pageIndex = a.page._pageIndex), delete a.page),
        i &&
          (t.set(r, i),
          e.update(`${r}:${JSON.stringify(i)}`),
          (n ||= !!i.bitmap)));
    }
    if (n) for (const r of t.values()) r.bitmap && i.push(r.bitmap);
    return t.size > 0 ? { map: t, hash: e.hexdigest(), transfer: i } : Wt;
  }
  get editorStats() {
    let t = null;
    const e = new Map();
    let i = 0,
      s = 0;
    for (const n of this.#Li.values()) {
      if (!(n instanceof Ut)) {
        n.popup && (n.popup.deleted ? (s += 1) : (i += 1));
        continue;
      }
      n.isCommentDeleted ? (s += 1) : n.hasEditedComment && (i += 1);
      const r = n.telemetryFinalData;
      if (!r) continue;
      const { type: a } = r;
      (e.has(a) || e.set(a, Object.getPrototypeOf(n).constructor),
        (t ||= Object.create(null)));
      const o = (t[a] ||= new Map());
      for (const [t, e] of Object.entries(r)) {
        if ("type" === t) continue;
        const i = o.getOrInsertComputed(t, j);
        i.set(e, (i.get(e) ?? 0) + 1);
      }
    }
    if (
      ((s > 0 || i > 0) &&
        ((t ||= Object.create(null)), (t.comments = { deleted: s, edited: i })),
      !t)
    )
      return null;
    for (const [n, r] of e) t[n] = r.computeTelemetryFinalData(t[n]);
    return t;
  }
  resetModifiedIds() {
    this.#Bi = null;
  }
  updateEditor(t, e) {
    const i = this.#Fi?.get(t);
    return !!i && (i.updateFromAnnotationLayer(e), !0);
  }
  getEditor(t) {
    return this.#Fi?.get(t) || null;
  }
  get modifiedIds() {
    if (this.#Bi) return this.#Bi;
    const t = [];
    if (this.#Fi)
      for (const e of this.#Fi.values())
        e.serialize() && t.push(e.annotationElementId);
    return (this.#Bi = { ids: new Set(t), hash: t.join(",") });
  }
  [Symbol.iterator]() {
    return this.#Li.entries();
  }
}
class Xt extends $t {
  #Ni = Wt;
  constructor(t) {
    super();
    const { serializable: e } = t;
    if (e === Wt) return;
    const { map: i, hash: s, transfer: n } = e,
      r = structuredClone(i, n ? { transfer: n } : null);
    this.#Ni = { map: r, hash: s, transfer: [] };
  }
  get print() {
    y("Should not call PrintAnnotationStorage.print");
  }
  get serializable() {
    return this.#Ni;
  }
  get modifiedIds() {
    return E(this, "modifiedIds", { ids: new Set(), hash: "" });
  }
}
class qt {
  #Ui = new Set();
  constructor({
    ownerDocument: t = globalThis.document,
    styleElement: e = null,
  }) {
    ((this._document = t),
      (this.nativeFontFaces = new Set()),
      (this.styleElement = null),
      (this.loadingRequests = []),
      (this.loadTestFontId = 0));
  }
  addNativeFontFace(t) {
    (this.nativeFontFaces.add(t), this._document.fonts.add(t));
  }
  removeNativeFontFace(t) {
    (this.nativeFontFaces.delete(t), this._document.fonts.delete(t));
  }
  insertRule(t) {
    this.styleElement ||
      ((this.styleElement = this._document.createElement("style")),
      this._document.documentElement
        .getElementsByTagName("head")[0]
        .append(this.styleElement));
    const e = this.styleElement.sheet;
    e.insertRule(t, e.cssRules.length);
  }
  clear() {
    for (const t of this.nativeFontFaces) this._document.fonts.delete(t);
    (this.nativeFontFaces.clear(),
      this.#Ui.clear(),
      this.styleElement &&
        (this.styleElement.remove(), (this.styleElement = null)));
  }
  async loadSystemFont({
    systemFontInfo: t,
    disableFontFace: e,
    _inspectFont: i,
  }) {
    if (t && !this.#Ui.has(t.loadedName)) {
      if (
        (w(
          !e,
          "loadSystemFont shouldn't be called when `disableFontFace` is set.",
        ),
        this.isFontLoadingAPISupported)
      ) {
        const { loadedName: e, src: s, style: n } = t,
          r = new FontFace(e, s, n);
        this.addNativeFontFace(r);
        try {
          (await r.load(), this.#Ui.add(e), i?.(t));
        } catch {
          (t.baseFontName, this.removeNativeFontFace(r));
        }
        return;
      }
      y("Not implemented: loadSystemFont without the Font Loading API.");
    }
  }
  async bind(t) {
    if (t.attached || (t.missingFile && !t.systemFontInfo)) return;
    if (((t.attached = !0), t.systemFontInfo))
      return void (await this.loadSystemFont(t));
    if (this.isFontLoadingAPISupported) {
      const e = t.createNativeFontFace();
      if (e) {
        this.addNativeFontFace(e);
        try {
          await e.loaded;
        } catch (i) {
          throw (e.family, (t.disableFontFace = !0), i);
        }
      }
      return;
    }
    const e = t.createFontFaceRule();
    if (e) {
      if ((this.insertRule(e), this.isSyncFontLoadingSupported)) return;
      await new Promise((e) => {
        const i = this._queueLoadingCallback(e);
        this._prepareFontLoadEvent(t, i);
      });
    }
  }
  get isFontLoadingAPISupported() {
    return E(this, "isFontLoadingAPISupported", !!this._document?.fonts);
  }
  get isSyncFontLoadingSupported() {
    return E(this, "isSyncFontLoadingSupported", s || R.platform.isFirefox);
  }
  _queueLoadingCallback(t) {
    const { loadingRequests: e } = this,
      i = {
        done: !1,
        complete: function () {
          for (
            w(!i.done, "completeRequest() cannot be called twice."),
              i.done = !0;
            e.length > 0 && e[0].done;
          ) {
            const t = e.shift();
            setTimeout(t.callback, 0);
          }
        },
        callback: t,
      };
    return (e.push(i), i);
  }
  get _loadTestFont() {
    return E(
      this,
      "_loadTestFont",
      atob(
        "T1RUTwALAIAAAwAwQ0ZGIDHtZg4AAAOYAAAAgUZGVE1lkzZwAAAEHAAAABxHREVGABQAFQAABDgAAAAeT1MvMlYNYwkAAAEgAAAAYGNtYXABDQLUAAACNAAAAUJoZWFk/xVFDQAAALwAAAA2aGhlYQdkA+oAAAD0AAAAJGhtdHgD6AAAAAAEWAAAAAZtYXhwAAJQAAAAARgAAAAGbmFtZVjmdH4AAAGAAAAAsXBvc3T/hgAzAAADeAAAACAAAQAAAAEAALZRFsRfDzz1AAsD6AAAAADOBOTLAAAAAM4KHDwAAAAAA+gDIQAAAAgAAgAAAAAAAAABAAADIQAAAFoD6AAAAAAD6AABAAAAAAAAAAAAAAAAAAAAAQAAUAAAAgAAAAQD6AH0AAUAAAKKArwAAACMAooCvAAAAeAAMQECAAACAAYJAAAAAAAAAAAAAQAAAAAAAAAAAAAAAFBmRWQAwAAuAC4DIP84AFoDIQAAAAAAAQAAAAAAAAAAACAAIAABAAAADgCuAAEAAAAAAAAAAQAAAAEAAAAAAAEAAQAAAAEAAAAAAAIAAQAAAAEAAAAAAAMAAQAAAAEAAAAAAAQAAQAAAAEAAAAAAAUAAQAAAAEAAAAAAAYAAQAAAAMAAQQJAAAAAgABAAMAAQQJAAEAAgABAAMAAQQJAAIAAgABAAMAAQQJAAMAAgABAAMAAQQJAAQAAgABAAMAAQQJAAUAAgABAAMAAQQJAAYAAgABWABYAAAAAAAAAwAAAAMAAAAcAAEAAAAAADwAAwABAAAAHAAEACAAAAAEAAQAAQAAAC7//wAAAC7////TAAEAAAAAAAABBgAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAD/gwAyAAAAAQAAAAAAAAAAAAAAAAAAAAABAAQEAAEBAQJYAAEBASH4DwD4GwHEAvgcA/gXBIwMAYuL+nz5tQXkD5j3CBLnEQACAQEBIVhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYAAABAQAADwACAQEEE/t3Dov6fAH6fAT+fPp8+nwHDosMCvm1Cvm1DAz6fBQAAAAAAAABAAAAAMmJbzEAAAAAzgTjFQAAAADOBOQpAAEAAAAAAAAADAAUAAQAAAABAAAAAgABAAAAAAAAAAAD6AAAAAAAAA==",
      ),
    );
  }
  _prepareFontLoadEvent(t, e) {
    function i(t, e) {
      return (
        (t.charCodeAt(e) << 24) |
        (t.charCodeAt(e + 1) << 16) |
        (t.charCodeAt(e + 2) << 8) |
        (255 & t.charCodeAt(e + 3))
      );
    }
    function s(t, e, i, s) {
      return t.substring(0, e) + s + t.substring(e + i);
    }
    let n, r;
    const a = this._document.createElement("canvas");
    ((a.width = 1), (a.height = 1));
    const o = a.getContext("2d");
    let l = 0;
    const h = `lt${Date.now()}${this.loadTestFontId++}`;
    let c = this._loadTestFont;
    c = s(c, 976, h.length, h);
    const d = 1482184792;
    let u = i(c, 16);
    for (n = 0, r = h.length - 3; n < r; n += 4) u = (u - d + i(h, n)) | 0;
    var p;
    (n < h.length && (u = (u - d + i(h + "XXX", n)) | 0),
      (c = s(
        c,
        16,
        4,
        ((p = u),
        String.fromCharCode(
          (p >> 24) & 255,
          (p >> 16) & 255,
          (p >> 8) & 255,
          255 & p,
        )),
      )));
    const g = `@font-face {font-family:"${h}";src:url(data:font/opentype;base64,${btoa(c)});}`;
    this.insertRule(g);
    const m = this._document.createElement("div");
    ((m.style.visibility = "hidden"),
      (m.style.width = m.style.height = "10px"),
      (m.style.position = "absolute"),
      (m.style.top = m.style.left = "0px"));
    for (const f of [t.loadedName, h]) {
      const t = this._document.createElement("span");
      ((t.textContent = "Hi"), (t.style.fontFamily = f), m.append(t));
    }
    (this._document.body.append(m),
      (function t(e, i) {
        ++l > 30
          ? i()
          : ((o.font = "30px " + e),
            o.fillText(".", 0, 20),
            o.getImageData(0, 0, 1, 1).data[3] > 0
              ? i()
              : setTimeout(t.bind(null, e, i)));
      })(h, () => {
        (m.remove(), e.complete());
      }));
  }
}
class Kt {
  #zi;
  constructor(t, e = null, i, s) {
    ((this.compiledGlyphs = Object.create(null)),
      (this.#zi = t),
      (this._inspectFont = e),
      i && Object.assign(this, i),
      s && (this.charProcOperatorList = s));
  }
  createNativeFontFace() {
    if (!this.data || this.disableFontFace) return null;
    let t;
    if (this.cssFontInfo) {
      const e = { weight: this.cssFontInfo.fontWeight };
      (this.cssFontInfo.italicAngle &&
        (e.style = `oblique ${this.cssFontInfo.italicAngle}deg`),
        (t = new FontFace(this.cssFontInfo.fontFamily, this.data, e)));
    } else t = new FontFace(this.loadedName, this.data, {});
    return (this._inspectFont?.(this), t);
  }
  createFontFaceRule() {
    if (!this.data || this.disableFontFace) return null;
    const t = `url(data:${this.mimetype};base64,${this.data.toBase64()});`;
    let e;
    if (this.cssFontInfo) {
      let i = `font-weight: ${this.cssFontInfo.fontWeight};`;
      (this.cssFontInfo.italicAngle &&
        (i += `font-style: oblique ${this.cssFontInfo.italicAngle}deg;`),
        (e = `@font-face {font-family:"${this.cssFontInfo.fontFamily}";${i}src:${t}}`));
    } else e = `@font-face {font-family:"${this.loadedName}";src:${t}}`;
    return (this._inspectFont?.(this, t), e);
  }
  getPathGenerator(t, e) {
    if (void 0 !== this.compiledGlyphs[e]) return this.compiledGlyphs[e];
    const i = this.loadedName + "_path_" + e;
    let s;
    try {
      s = t.get(i);
    } catch (r) {}
    const n = Et(s?.path);
    return (
      this.fontExtraProperties || t.delete(i),
      (this.compiledGlyphs[e] = n)
    );
  }
  get black() {
    return this.#zi.black;
  }
  get bold() {
    return this.#zi.bold;
  }
  get disableFontFace() {
    return this.#zi.disableFontFace ?? !1;
  }
  set disableFontFace(t) {
    E(this, "disableFontFace", !!t);
  }
  get fontExtraProperties() {
    return this.#zi.fontExtraProperties ?? !1;
  }
  get isInvalidPDFjsFont() {
    return this.#zi.isInvalidPDFjsFont;
  }
  get isType3Font() {
    return this.#zi.isType3Font;
  }
  get italic() {
    return this.#zi.italic;
  }
  get missingFile() {
    return this.#zi.missingFile;
  }
  get remeasure() {
    return this.#zi.remeasure;
  }
  get vertical() {
    return this.#zi.vertical;
  }
  get ascent() {
    return this.#zi.ascent;
  }
  get defaultWidth() {
    return this.#zi.defaultWidth;
  }
  get descent() {
    return this.#zi.descent;
  }
  get bbox() {
    return this.#zi.bbox;
  }
  set bbox(t) {
    E(this, "bbox", t);
  }
  get fontMatrix() {
    return this.#zi.fontMatrix;
  }
  get fallbackName() {
    return this.#zi.fallbackName;
  }
  get loadedName() {
    return this.#zi.loadedName;
  }
  get mimetype() {
    return this.#zi.mimetype;
  }
  get name() {
    return this.#zi.name;
  }
  get data() {
    return this.#zi.data;
  }
  clearData() {
    this.#zi.clearData();
  }
  get cssFontInfo() {
    return this.#zi.cssFontInfo;
  }
  get systemFontInfo() {
    return this.#zi.systemFontInfo;
  }
  get defaultVMetrics() {
    return this.#zi.defaultVMetrics;
  }
}
class Yt {
  #Hi;
  #ji;
  #Gi;
  static strings = ["fontFamily", "fontWeight", "italicAngle"];
  static write(t) {
    const e = new TextEncoder(),
      i = {};
    let s = 0;
    for (const l of Yt.strings) {
      const n = e.encode(t[l]);
      ((i[l] = n), (s += 4 + n.length));
    }
    const n = new ArrayBuffer(s),
      r = new Uint8Array(n),
      a = new DataView(n);
    let o = 0;
    for (const l of Yt.strings) {
      const t = i[l],
        e = t.length;
      (a.setUint32(o, e), r.set(t, o + 4), (o += 4 + e));
    }
    return (w(o === n.byteLength, "CssFontInfo.write: Buffer overflow"), n);
  }
  constructor(t) {
    ((this.#Hi = t),
      (this.#ji = new DataView(this.#Hi)),
      (this.#Gi = new TextDecoder()));
  }
  #Vi(t) {
    w(t < Yt.strings.length, "Invalid string index");
    let e = 0;
    for (let s = 0; s < t; s++) e += this.#ji.getUint32(e) + 4;
    const i = this.#ji.getUint32(e);
    return this.#Gi.decode(new Uint8Array(this.#Hi, e + 4, i));
  }
  get fontFamily() {
    return this.#Vi(0);
  }
  get fontWeight() {
    return this.#Vi(1);
  }
  get italicAngle() {
    return this.#Vi(2);
  }
}
class Jt {
  #Hi;
  #ji;
  #Gi;
  static strings = ["css", "loadedName", "baseFontName", "src"];
  static write(t) {
    const e = new TextEncoder(),
      i = {};
    let s = 0;
    for (const d of Jt.strings) {
      const n = e.encode(t[d]);
      ((i[d] = n), (s += 4 + n.length));
    }
    s += 4;
    let n,
      r,
      a = 1 + s;
    t.style &&
      ((n = e.encode(t.style.style)),
      (r = e.encode(t.style.weight)),
      (a += 4 + n.length + 4 + r.length));
    const o = new ArrayBuffer(a),
      l = new Uint8Array(o),
      h = new DataView(o);
    let c = 0;
    (h.setUint8(c++, t.guessFallback ? 1 : 0),
      h.setUint32(c, 0),
      (c += 4),
      (s = 0));
    for (const d of Jt.strings) {
      const t = i[d],
        e = t.length;
      ((s += 4 + e), h.setUint32(c, e), l.set(t, c + 4), (c += 4 + e));
    }
    return (
      h.setUint32(c - s - 4, s),
      t.style &&
        (h.setUint32(c, n.length),
        l.set(n, c + 4),
        (c += 4 + n.length),
        h.setUint32(c, r.length),
        l.set(r, c + 4),
        (c += 4 + r.length)),
      w(c <= o.byteLength, "SubstitionInfo.write: Buffer overflow"),
      o.transferToFixedLength(c)
    );
  }
  constructor(t) {
    ((this.#Hi = t),
      (this.#ji = new DataView(this.#Hi)),
      (this.#Gi = new TextDecoder()));
  }
  get guessFallback() {
    return 0 !== this.#ji.getUint8(0);
  }
  #Vi(t) {
    w(t < Jt.strings.length, "Invalid string index");
    let e = 5;
    for (let s = 0; s < t; s++) e += this.#ji.getUint32(e) + 4;
    const i = this.#ji.getUint32(e);
    return this.#Gi.decode(new Uint8Array(this.#Hi, e + 4, i));
  }
  get css() {
    return this.#Vi(0);
  }
  get loadedName() {
    return this.#Vi(1);
  }
  get baseFontName() {
    return this.#Vi(2);
  }
  get src() {
    return this.#Vi(3);
  }
  get style() {
    let t = 1;
    t += 4 + this.#ji.getUint32(t);
    const e = this.#ji.getUint32(t),
      i = this.#Gi.decode(new Uint8Array(this.#Hi, t + 4, e));
    t += 4 + e;
    const s = this.#ji.getUint32(t);
    return {
      style: i,
      weight: this.#Gi.decode(new Uint8Array(this.#Hi, t + 4, s)),
    };
  }
}
class Qt {
  static bools = [
    "black",
    "bold",
    "disableFontFace",
    "fontExtraProperties",
    "isInvalidPDFjsFont",
    "isType3Font",
    "italic",
    "missingFile",
    "remeasure",
    "vertical",
  ];
  static numbers = ["ascent", "defaultWidth", "descent"];
  static strings = ["fallbackName", "loadedName", "mimetype", "name"];
  static #Wi = Math.ceil((2 * this.bools.length) / 8);
  static #$i = this.#Wi + 8 * this.numbers.length;
  static #Xi = this.#$i + 1 + 8;
  static #qi = this.#Xi + 1 + 48;
  static #Ki = this.#qi + 1 + 6;
  #Hi;
  #Gi;
  #ji;
  constructor({ data: t, extra: e }) {
    ((this.#Hi = t),
      (this.#Gi = new TextDecoder()),
      (this.#ji = new DataView(this.#Hi)),
      e && Object.assign(this, e));
  }
  #Yi(t) {
    w(t < Qt.bools.length, "Invalid boolean index");
    const e = Math.floor(t / 4),
      i = (2 * t) % 8,
      s = (this.#ji.getUint8(e) >> i) & 3;
    return 0 === s ? void 0 : 2 === s;
  }
  get black() {
    return this.#Yi(0);
  }
  get bold() {
    return this.#Yi(1);
  }
  get disableFontFace() {
    return this.#Yi(2);
  }
  get fontExtraProperties() {
    return this.#Yi(3);
  }
  get isInvalidPDFjsFont() {
    return this.#Yi(4);
  }
  get isType3Font() {
    return this.#Yi(5);
  }
  get italic() {
    return this.#Yi(6);
  }
  get missingFile() {
    return this.#Yi(7);
  }
  get remeasure() {
    return this.#Yi(8);
  }
  get vertical() {
    return this.#Yi(9);
  }
  #Ji(t) {
    return (
      w(t < Qt.numbers.length, "Invalid number index"),
      this.#ji.getFloat64(Qt.#Wi + 8 * t)
    );
  }
  get ascent() {
    return this.#Ji(0);
  }
  get defaultWidth() {
    return this.#Ji(1);
  }
  get descent() {
    return this.#Ji(2);
  }
  get bbox() {
    let t = Qt.#$i;
    if (0 === this.#ji.getUint8(t)) return;
    t += 1;
    const e = [];
    for (let i = 0; i < 4; i++) (e.push(this.#ji.getInt16(t, !0)), (t += 2));
    return e;
  }
  get fontMatrix() {
    let t = Qt.#Xi;
    if (0 === this.#ji.getUint8(t)) return;
    t += 1;
    const e = [];
    for (let i = 0; i < 6; i++) (e.push(this.#ji.getFloat64(t, !0)), (t += 8));
    return e;
  }
  get defaultVMetrics() {
    let t = Qt.#qi;
    if (0 === this.#ji.getUint8(t)) return;
    t += 1;
    const e = [];
    for (let i = 0; i < 3; i++) (e.push(this.#ji.getInt16(t, !0)), (t += 2));
    return e;
  }
  #Vi(t) {
    w(t < Qt.strings.length, "Invalid string index");
    let e = Qt.#Ki + 4;
    for (let n = 0; n < t; n++) e += this.#ji.getUint32(e) + 4;
    const i = this.#ji.getUint32(e),
      s = new Uint8Array(i);
    return (s.set(new Uint8Array(this.#Hi, e + 4, i)), this.#Gi.decode(s));
  }
  get fallbackName() {
    return this.#Vi(0);
  }
  get loadedName() {
    return this.#Vi(1);
  }
  get mimetype() {
    return this.#Vi(2);
  }
  get name() {
    return this.#Vi(3);
  }
  get data() {
    let t = Qt.#Ki;
    ((t += 4 + this.#ji.getUint32(t)),
      (t += 4 + this.#ji.getUint32(t)),
      (t += 4 + this.#ji.getUint32(t)));
    const e = this.#ji.getUint32(t);
    if (0 !== e) return new Uint8Array(this.#Hi, t + 4, e);
  }
  clearData() {
    let t = Qt.#Ki;
    ((t += 4 + this.#ji.getUint32(t)),
      (t += 4 + this.#ji.getUint32(t)),
      (t += 4 + this.#ji.getUint32(t)));
    const e = this.#ji.getUint32(t);
    (new Uint8Array(this.#Hi, t + 4, e).fill(0), this.#ji.setUint32(t, 0));
  }
  get cssFontInfo() {
    let t = Qt.#Ki;
    ((t += 4 + this.#ji.getUint32(t)), (t += 4 + this.#ji.getUint32(t)));
    const e = this.#ji.getUint32(t);
    if (0 === e) return null;
    const i = new Uint8Array(e);
    return (i.set(new Uint8Array(this.#Hi, t + 4, e)), new Yt(i.buffer));
  }
  get systemFontInfo() {
    let t = Qt.#Ki;
    t += 4 + this.#ji.getUint32(t);
    const e = this.#ji.getUint32(t);
    if (0 === e) return null;
    const i = new Uint8Array(e);
    return (i.set(new Uint8Array(this.#Hi, t + 4, e)), new Jt(i.buffer));
  }
  static write(t) {
    const e = t.systemFontInfo ? Jt.write(t.systemFontInfo) : null,
      i = t.cssFontInfo ? Yt.write(t.cssFontInfo) : null,
      s = new TextEncoder(),
      n = {};
    let r = 0;
    for (const g of Qt.strings)
      ((n[g] = s.encode(t[g])), (r += 4 + n[g].length));
    const a =
        Qt.#Ki +
        4 +
        r +
        4 +
        (e ? e.byteLength : 0) +
        4 +
        (i ? i.byteLength : 0) +
        4 +
        (t.data ? t.data.length : 0),
      o = new ArrayBuffer(a),
      l = new Uint8Array(o),
      h = new DataView(o);
    let c = 0;
    const d = Qt.bools.length;
    let u = 0,
      p = 0;
    for (let g = 0; g < d; g++) {
      const e = t[Qt.bools[g]];
      ((u |= (void 0 === e ? 0 : e ? 2 : 1) << p),
        (p += 2),
        (8 !== p && g !== d - 1) || (h.setUint8(c++, u), (u = 0), (p = 0)));
    }
    w(c === Qt.#Wi, "FontInfo.write: Boolean properties offset mismatch");
    for (const g of Qt.numbers) (h.setFloat64(c, t[g]), (c += 8));
    if (
      (w(c === Qt.#$i, "FontInfo.write: Number properties offset mismatch"),
      t.bbox)
    ) {
      h.setUint8(c++, 4);
      for (const e of t.bbox) (h.setInt16(c, e, !0), (c += 2));
    } else (h.setUint8(c++, 0), (c += 8));
    if (
      (w(c === Qt.#Xi, "FontInfo.write: BBox properties offset mismatch"),
      t.fontMatrix)
    ) {
      h.setUint8(c++, 6);
      for (const e of t.fontMatrix) (h.setFloat64(c, e, !0), (c += 8));
    } else (h.setUint8(c++, 0), (c += 48));
    if (
      (w(c === Qt.#qi, "FontInfo.write: FontMatrix properties offset mismatch"),
      t.defaultVMetrics)
    ) {
      h.setUint8(c++, 1);
      for (const e of t.defaultVMetrics) (h.setInt16(c, e, !0), (c += 2));
    } else (h.setUint8(c++, 0), (c += 6));
    (w(
      c === Qt.#Ki,
      "FontInfo.write: DefaultVMetrics properties offset mismatch",
    ),
      h.setUint32(Qt.#Ki, 0),
      (c += 4));
    for (const g of Qt.strings) {
      const t = n[g],
        e = t.length;
      (h.setUint32(c, e), l.set(t, c + 4), (c += 4 + e));
    }
    if ((h.setUint32(Qt.#Ki, c - Qt.#Ki - 4), e)) {
      const t = e.byteLength;
      (h.setUint32(c, t),
        w(
          c + 4 + t <= o.byteLength,
          "FontInfo.write: Buffer overflow at systemFontInfo",
        ),
        l.set(new Uint8Array(e), c + 4),
        (c += 4 + t));
    } else (h.setUint32(c, 0), (c += 4));
    if (i) {
      const t = i.byteLength;
      (h.setUint32(c, t),
        w(
          c + 4 + t <= o.byteLength,
          "FontInfo.write: Buffer overflow at cssFontInfo",
        ),
        l.set(new Uint8Array(i), c + 4),
        (c += 4 + t));
    } else (h.setUint32(c, 0), (c += 4));
    return (
      void 0 === t.data
        ? (h.setUint32(c, 0), (c += 4))
        : (h.setUint32(c, t.data.length),
          l.set(t.data, c + 4),
          (c += 4 + t.data.length)),
      w(c <= o.byteLength, "FontInfo.write: Buffer overflow"),
      o.transferToFixedLength(c)
    );
  }
}
class Zt {
  static #Qi = 0;
  static #Zi = 1;
  static #ts = 2;
  static #es = 3;
  static #is = 4;
  static #ss = 8;
  static #ns = 12;
  static #rs = 16;
  constructor(t) {
    ((this.buffer = t),
      (this.view = new DataView(t)),
      (this.data = new Uint8Array(t)));
  }
  static write(t) {
    let e,
      i = null,
      s = [],
      n = [],
      r = [],
      a = [],
      o = null,
      l = null;
    switch (t[0]) {
      case "RadialAxial":
        ((e = "axial" === t[1] ? 1 : 2),
          (i = t[2]),
          (r = t[3]),
          1 === e
            ? s.push(...t[4], ...t[5])
            : s.push(t[4][0], t[4][1], t[6], t[5][0], t[5][1], t[7]));
        break;
      case "Mesh":
        ((e = 3),
          (o = t[1]),
          (s = t[2]),
          (n = t[3]),
          (a = t[4] || []),
          (i = t[6]),
          (l = t[7]));
        break;
      default:
        throw new Error(`Unsupported pattern type: ${t[0]}`);
    }
    const h = Math.floor(s.length / 2),
      c = Math.floor(n.length / 3),
      d = r.length,
      u = a.length;
    let p = 0;
    for (const v of a)
      ((p += 1),
        (p = 4 * Math.ceil(p / 4)),
        (p += 4 + 4 * v.coords.length),
        (p += 4 + 4 * v.colors.length),
        void 0 !== v.verticesPerRow && (p += 4));
    const g = new ArrayBuffer(
        20 + 8 * h + 3 * c + 8 * d + (i ? 16 : 0) + (l ? 3 : 0) + p,
      ),
      m = new DataView(g),
      f = new Uint8Array(g);
    (m.setUint8(Zt.#Qi, e),
      m.setUint8(Zt.#Zi, i ? 1 : 0),
      m.setUint8(Zt.#ts, l ? 1 : 0),
      m.setUint8(Zt.#es, o),
      m.setUint32(Zt.#is, h, !0),
      m.setUint32(Zt.#ss, c, !0),
      m.setUint32(Zt.#ns, d, !0),
      m.setUint32(Zt.#rs, u, !0));
    let b = 20;
    (new Float32Array(g, b, 2 * h).set(s),
      (b += 8 * h),
      f.set(n, b),
      (b += 3 * c));
    for (const [v, y] of r)
      (m.setFloat32(b, v, !0),
        (b += 4),
        m.setUint32(b, parseInt(y.slice(1), 16), !0),
        (b += 4));
    if (i) for (const v of i) (m.setFloat32(b, v, !0), (b += 4));
    l && (f.set(l, b), (b += 3));
    for (let v = 0; v < a.length; v++) {
      const t = a[v];
      (m.setUint8(b, t.type),
        (b += 1),
        (b = 4 * Math.ceil(b / 4)),
        m.setUint32(b, t.coords.length, !0),
        (b += 4),
        new Int32Array(g, b, t.coords.length).set(t.coords),
        (b += 4 * t.coords.length),
        m.setUint32(b, t.colors.length, !0),
        (b += 4),
        new Int32Array(g, b, t.colors.length).set(t.colors),
        (b += 4 * t.colors.length),
        void 0 !== t.verticesPerRow &&
          (m.setUint32(b, t.verticesPerRow, !0), (b += 4)));
    }
    return g;
  }
  getIR() {
    const t = this.view,
      e = this.data[Zt.#Qi],
      i = !!this.data[Zt.#Zi],
      s = !!this.data[Zt.#ts],
      n = t.getUint32(Zt.#is, !0),
      r = t.getUint32(Zt.#ss, !0),
      a = t.getUint32(Zt.#ns, !0),
      o = t.getUint32(Zt.#rs, !0);
    let l = 20;
    const h = new Float32Array(this.buffer, l, 2 * n);
    l += 8 * n;
    const c = new Uint8Array(this.buffer, l, 3 * r);
    l += 3 * r;
    const d = [];
    for (let m = 0; m < a; ++m) {
      const e = t.getFloat32(l, !0);
      l += 4;
      const i = t.getUint32(l, !0);
      ((l += 4), d.push([e, `#${i.toString(16).padStart(6, "0")}`]));
    }
    let u = null;
    if (i) {
      u = [];
      for (let e = 0; e < 4; ++e) (u.push(t.getFloat32(l, !0)), (l += 4));
    }
    let p = null;
    s && ((p = new Uint8Array(this.buffer, l, 3)), (l += 3));
    const g = [];
    for (let m = 0; m < o; ++m) {
      const e = t.getUint8(l);
      ((l += 1), (l = 4 * Math.ceil(l / 4)));
      const i = t.getUint32(l, !0);
      l += 4;
      const s = new Int32Array(this.buffer, l, i);
      l += 4 * i;
      const n = t.getUint32(l, !0);
      l += 4;
      const r = new Int32Array(this.buffer, l, n);
      l += 4 * n;
      const a = { type: e, coords: s, colors: r };
      (2 === e && ((a.verticesPerRow = t.getUint32(l, !0)), (l += 4)),
        g.push(a));
    }
    if (1 === e)
      return [
        "RadialAxial",
        "axial",
        u,
        d,
        Array.from(h.slice(0, 2)),
        Array.from(h.slice(2, 4)),
        null,
        null,
      ];
    if (2 === e)
      return [
        "RadialAxial",
        "radial",
        u,
        d,
        [h[0], h[1]],
        [h[3], h[4]],
        h[2],
        h[5],
      ];
    if (3 === e) {
      const t = this.data[Zt.#es];
      let e = null;
      if (h.length > 0) {
        let t = h[0],
          i = h[0],
          s = h[1],
          n = h[1];
        for (let e = 0; e < h.length; e += 2) {
          const r = h[e],
            a = h[e + 1];
          ((t = t > r ? r : t),
            (s = s > a ? a : s),
            (i = i < r ? r : i),
            (n = n < a ? a : n));
        }
        e = [t, s, i, n];
      }
      return ["Mesh", t, h, c, g, e, u, p];
    }
    throw new Error(`Unsupported pattern kind: ${e}`);
  }
}
class te {
  static write(t) {
    let e, i;
    return (
      R.isFloat16ArraySupported
        ? ((i = new ArrayBuffer(2 * t.length)), (e = new Float16Array(i)))
        : ((i = new ArrayBuffer(4 * t.length)), (e = new Float32Array(i))),
      e.set(t),
      i
    );
  }
  #Hi;
  constructor(t) {
    this.#Hi = t;
  }
  get path() {
    return R.isFloat16ArraySupported
      ? new Float16Array(this.#Hi)
      : new Float32Array(this.#Hi);
  }
}
function ee(t) {
  if ("string" != typeof t) return null;
  if (t.endsWith("/")) return t;
  throw new Error(`Invalid factory url: "${t}" must include trailing slash.`);
}
const ie = (t) =>
    "object" == typeof t &&
    Number.isInteger(t?.num) &&
    t.num >= 0 &&
    Number.isInteger(t?.gen) &&
    t.gen >= 0,
  se = function (t, e, i) {
    if (!Array.isArray(i) || i.length < 2) return !1;
    const [s, n, ...r] = i;
    if (!t(s) && !Number.isInteger(s)) return !1;
    if (!e(n)) return !1;
    const a = r.length;
    let o = !0;
    switch (n.name) {
      case "XYZ":
        if (a < 2 || a > 3) return !1;
        break;
      case "Fit":
      case "FitB":
        return 0 === a;
      case "FitH":
      case "FitBH":
      case "FitV":
      case "FitBV":
        if (a > 1) return !1;
        break;
      case "FitR":
        if (4 !== a) return !1;
        o = !1;
        break;
      default:
        return !1;
    }
    for (const l of r)
      if (!("number" == typeof l || (o && null === l))) return !1;
    return !0;
  }.bind(null, ie, (t) => "object" == typeof t && "string" == typeof t?.name);
class ne {
  #o = new Map();
  #as = Promise.resolve();
  postMessage(t, e) {
    const i = { data: structuredClone(t, e ? { transfer: e } : null) };
    this.#as.then(() => {
      for (const [t] of this.#o) t.call(this, i);
    });
  }
  addEventListener(t, e, i = null) {
    let s = null;
    if (i?.signal instanceof AbortSignal) {
      const { signal: n } = i;
      if (n.aborted) return;
      const r = () => this.removeEventListener(t, e);
      ((s = () => n.removeEventListener("abort", r)),
        n.addEventListener("abort", r));
    }
    this.#o.set(e, s);
  }
  removeEventListener(t, e) {
    const i = this.#o.get(e);
    (i?.(), this.#o.delete(e));
  }
  terminate() {
    for (const [, t] of this.#o) t?.();
    this.#o.clear();
  }
}
i(1689);
function re() {}
function ae(t) {
  if (
    t instanceof k ||
    t instanceof M ||
    t instanceof _ ||
    t instanceof D ||
    t instanceof T
  )
    return t;
  switch (
    (t instanceof Error ||
      ("object" == typeof t && null !== t) ||
      y('wrapReason: Expected "reason" to be a (possibly cloned) Error.'),
    t.name)
  ) {
    case "AbortException":
      return new k(t.message);
    case "InvalidPDFException":
      return new M(t.message);
    case "PasswordException":
      return new _(t.message, t.code);
    case "ResponseException":
      return new D(t.message, t.status, t.missing);
    case "UnknownErrorException":
      return new T(t.message, t.details);
  }
  return new T(t.message, t.toString());
}
class oe {
  #os = new AbortController();
  constructor(t, e, i) {
    ((this.sourceName = t),
      (this.targetName = e),
      (this.comObj = i),
      (this.callbackId = 1),
      (this.streamId = 1),
      (this.streamSinks = Object.create(null)),
      (this.streamControllers = Object.create(null)),
      (this.callbackCapabilities = Object.create(null)),
      (this.actionHandler = Object.create(null)),
      i.addEventListener("message", this.#ls.bind(this), {
        signal: this.#os.signal,
      }));
  }
  #ls({ data: t }) {
    if (t.targetName !== this.sourceName) return;
    if (t.stream) return void this.#hs(t);
    if (t.callback) {
      const e = t.callbackId,
        i = this.callbackCapabilities[e];
      if (!i) throw new Error(`Cannot resolve callback ${e}`);
      if ((delete this.callbackCapabilities[e], 1 === t.callback))
        i.resolve(t.data);
      else {
        if (2 !== t.callback) throw new Error("Unexpected callback case");
        i.reject(ae(t.reason));
      }
      return;
    }
    const e = this.actionHandler[t.action];
    if (!e) throw new Error(`Unknown action from worker: ${t.action}`);
    if (t.callbackId) {
      const i = this.sourceName,
        s = t.sourceName,
        n = this.comObj;
      return void Promise.try(e, t.data).then(
        function (e) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            callback: 1,
            callbackId: t.callbackId,
            data: e,
          });
        },
        function (e) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            callback: 2,
            callbackId: t.callbackId,
            reason: ae(e),
          });
        },
      );
    }
    t.streamId ? this.#cs(t) : e(t.data);
  }
  on(t, e) {
    const i = this.actionHandler;
    if (i[t]) throw new Error(`There is already an actionName called "${t}"`);
    i[t] = e;
  }
  send(t, e, i) {
    this.comObj.postMessage(
      {
        sourceName: this.sourceName,
        targetName: this.targetName,
        action: t,
        data: e,
      },
      i,
    );
  }
  sendWithPromise(t, e, i) {
    const s = this.callbackId++,
      n = Promise.withResolvers();
    this.callbackCapabilities[s] = n;
    try {
      this.comObj.postMessage(
        {
          sourceName: this.sourceName,
          targetName: this.targetName,
          action: t,
          callbackId: s,
          data: e,
        },
        i,
      );
    } catch (r) {
      n.reject(r);
    }
    return n.promise;
  }
  sendWithStream(t, e, i, s) {
    const n = this.streamId++,
      r = this.sourceName,
      a = this.targetName,
      o = this.comObj;
    return new ReadableStream(
      {
        start: (i) => {
          const l = Promise.withResolvers();
          return (
            (this.streamControllers[n] = {
              controller: i,
              startCall: l,
              pullCall: null,
              cancelCall: null,
              isClosed: !1,
            }),
            o.postMessage(
              {
                sourceName: r,
                targetName: a,
                action: t,
                streamId: n,
                data: e,
                desiredSize: i.desiredSize,
              },
              s,
            ),
            l.promise
          );
        },
        pull: (t) => {
          const e = Promise.withResolvers();
          return (
            (this.streamControllers[n].pullCall = e),
            o.postMessage({
              sourceName: r,
              targetName: a,
              stream: 6,
              streamId: n,
              desiredSize: t.desiredSize,
            }),
            e.promise
          );
        },
        cancel: (t) => {
          w(t instanceof Error, "cancel must have a valid reason");
          const e = Promise.withResolvers();
          return (
            (this.streamControllers[n].cancelCall = e),
            (this.streamControllers[n].isClosed = !0),
            o.postMessage({
              sourceName: r,
              targetName: a,
              stream: 1,
              streamId: n,
              reason: ae(t),
            }),
            e.promise
          );
        },
      },
      i,
    );
  }
  #cs(t) {
    const e = t.streamId,
      i = this.sourceName,
      s = t.sourceName,
      n = this.comObj,
      r = this,
      a = this.actionHandler[t.action],
      o = {
        enqueue(t, r = 1, a) {
          if (this.isCancelled) return;
          const o = this.desiredSize;
          ((this.desiredSize -= r),
            o > 0 &&
              this.desiredSize <= 0 &&
              ((this.sinkCapability = Promise.withResolvers()),
              (this.ready = this.sinkCapability.promise)),
            n.postMessage(
              {
                sourceName: i,
                targetName: s,
                stream: 4,
                streamId: e,
                chunk: t,
              },
              a,
            ));
        },
        close() {
          this.isCancelled ||
            ((this.isCancelled = !0),
            n.postMessage({
              sourceName: i,
              targetName: s,
              stream: 3,
              streamId: e,
            }),
            delete r.streamSinks[e]);
        },
        error(t) {
          (w(t instanceof Error, "error must have a valid reason"),
            this.isCancelled ||
              ((this.isCancelled = !0),
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: 5,
                streamId: e,
                reason: ae(t),
              })));
        },
        sinkCapability: Promise.withResolvers(),
        onPull: null,
        onCancel: null,
        isCancelled: !1,
        desiredSize: t.desiredSize,
        ready: null,
      };
    (o.sinkCapability.resolve(),
      (o.ready = o.sinkCapability.promise),
      (this.streamSinks[e] = o),
      Promise.try(a, t.data, o).then(
        function () {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: 8,
            streamId: e,
            success: !0,
          });
        },
        function (t) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: 8,
            streamId: e,
            reason: ae(t),
          });
        },
      ));
  }
  #hs(t) {
    const e = t.streamId,
      i = this.sourceName,
      s = t.sourceName,
      n = this.comObj,
      r = this.streamControllers[e],
      a = this.streamSinks[e];
    switch (t.stream) {
      case 8:
        t.success ? r.startCall.resolve() : r.startCall.reject(ae(t.reason));
        break;
      case 7:
        t.success ? r.pullCall.resolve() : r.pullCall.reject(ae(t.reason));
        break;
      case 6:
        if (!a) {
          n.postMessage({
            sourceName: i,
            targetName: s,
            stream: 7,
            streamId: e,
            success: !0,
          });
          break;
        }
        (a.desiredSize <= 0 && t.desiredSize > 0 && a.sinkCapability.resolve(),
          (a.desiredSize = t.desiredSize),
          Promise.try(a.onPull || re).then(
            function () {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: 7,
                streamId: e,
                success: !0,
              });
            },
            function (t) {
              n.postMessage({
                sourceName: i,
                targetName: s,
                stream: 7,
                streamId: e,
                reason: ae(t),
              });
            },
          ));
        break;
      case 4:
        if ((w(r, "enqueue should have stream controller"), r.isClosed)) break;
        r.controller.enqueue(t.chunk);
        break;
      case 3:
        if ((w(r, "close should have stream controller"), r.isClosed)) break;
        ((r.isClosed = !0), r.controller.close(), this.#ds(r, e));
        break;
      case 5:
        (w(r, "error should have stream controller"),
          r.controller.error(ae(t.reason)),
          this.#ds(r, e));
        break;
      case 2:
        (t.success ? r.cancelCall.resolve() : r.cancelCall.reject(ae(t.reason)),
          this.#ds(r, e));
        break;
      case 1:
        if (!a) break;
        const o = ae(t.reason);
        (Promise.try(a.onCancel || re, o).then(
          function () {
            n.postMessage({
              sourceName: i,
              targetName: s,
              stream: 2,
              streamId: e,
              success: !0,
            });
          },
          function (t) {
            n.postMessage({
              sourceName: i,
              targetName: s,
              stream: 2,
              streamId: e,
              reason: ae(t),
            });
          },
        ),
          a.sinkCapability.reject(o),
          (a.isCancelled = !0),
          delete this.streamSinks[e]);
        break;
      default:
        throw new Error("Unexpected stream case");
    }
  }
  async #ds(t, e) {
    (await Promise.allSettled([
      t.startCall?.promise,
      t.pullCall?.promise,
      t.cancelCall?.promise,
    ]),
      delete this.streamControllers[e]);
  }
  destroy() {
    (this.#os?.abort(), (this.#os = null));
  }
}
class le {
  #us = !1;
  constructor({ enableHWA: t = !1 }) {
    this.#us = t;
  }
  create(t, e) {
    if (t <= 0 || e <= 0) throw new Error("Invalid canvas size");
    const i = this._createCanvas(t, e);
    return {
      canvas: i,
      context: i.getContext("2d", { willReadFrequently: !this.#us }),
    };
  }
  reset(t, e, i) {
    if (!t.canvas) throw new Error("Canvas is not specified");
    if (e <= 0 || i <= 0) throw new Error("Invalid canvas size");
    ((t.canvas.width = e), (t.canvas.height = i));
  }
  destroy(t) {
    if (!t.canvas) throw new Error("Canvas is not specified");
    ((t.canvas.width = 0),
      (t.canvas.height = 0),
      (t.canvas = null),
      (t.context = null));
  }
  _createCanvas(t, e) {
    y("Abstract method `_createCanvas` called.");
  }
}
class he extends le {
  constructor({ ownerDocument: t = globalThis.document, enableHWA: e = !1 }) {
    (super({ enableHWA: e }), (this._document = t));
  }
  _createCanvas(t, e) {
    const i = this._document.createElement("canvas");
    return ((i.width = t), (i.height = e), i);
  }
}
class ce {
  constructor({ baseUrl: t = null, isCompressed: e = !0 }) {
    ((this.baseUrl = t), (this.isCompressed = e));
  }
  async fetch({ name: t }) {
    if (!this.baseUrl)
      throw new Error(
        "Ensure that the `cMapUrl` and `cMapPacked` API parameters are provided.",
      );
    if (!t) throw new Error("CMap name must be specified.");
    const e = this.baseUrl + t + (this.isCompressed ? ".bcmap" : "");
    return this._fetch(e)
      .then((t) => ({ cMapData: t, isCompressed: this.isCompressed }))
      .catch((t) => {
        throw new Error(
          `Unable to load ${this.isCompressed ? "binary " : ""}CMap at: ${e}`,
        );
      });
  }
  async _fetch(t) {
    y("Abstract method `_fetch` called.");
  }
}
class de extends ce {
  async _fetch(t) {
    const e = await K(t, this.isCompressed ? "bytes" : "text");
    return e instanceof Uint8Array ? e : I(e);
  }
}
i(2489);
class ue {
  addFilter(t) {
    return "none";
  }
  addHCMFilter(t, e) {
    return "none";
  }
  addAlphaFilter(t) {
    return "none";
  }
  addLuminosityFilter(t) {
    return "none";
  }
  addHighlightHCMFilter(t, e, i, s, n) {
    return "none";
  }
  destroy(t = !1) {}
}
class pe extends ue {
  #ps;
  #gs;
  #ms;
  #fs;
  #bs;
  #vs;
  #O = 0;
  constructor({ docId: t, ownerDocument: e = globalThis.document }) {
    (super(), (this.#fs = t), (this.#bs = e));
  }
  get #U() {
    return (this.#gs ||= new Map());
  }
  get #ys() {
    return (this.#vs ||= new Map());
  }
  get #ws() {
    if (!this.#ms) {
      const t = this.#bs.createElement("div"),
        { style: e } = t;
      ((e.visibility = "hidden"),
        (e.contain = "strict"),
        (e.width = e.height = 0),
        (e.position = "absolute"),
        (e.top = e.left = 0),
        (e.zIndex = -1));
      const i = this.#bs.createElementNS(X, "svg");
      (i.setAttribute("width", 0),
        i.setAttribute("height", 0),
        (this.#ms = this.#bs.createElementNS(X, "defs")),
        t.append(i),
        i.append(this.#ms),
        this.#bs.body.append(t));
    }
    return this.#ms;
  }
  #As(t) {
    if (1 === t.length) {
      const e = t[0],
        i = new Array(256);
      for (let t = 0; t < 256; t++) i[t] = e[t] / 255;
      const s = i.join(",");
      return [s, s, s];
    }
    const [e, i, s] = t,
      n = new Array(256),
      r = new Array(256),
      a = new Array(256);
    for (let o = 0; o < 256; o++)
      ((n[o] = e[o] / 255), (r[o] = i[o] / 255), (a[o] = s[o] / 255));
    return [n.join(","), r.join(","), a.join(",")];
  }
  #xs(t) {
    if (void 0 === this.#ps) {
      this.#ps = "";
      const t = this.#bs.URL;
      t !== this.#bs.baseURI && (Q(t) || (this.#ps = x(t, "")));
    }
    return `url(${this.#ps}#${t})`;
  }
  addFilter(t) {
    if (!t) return "none";
    let e = this.#U.get(t);
    if (e) return e;
    const [i, s, n] = this.#As(t),
      r = 1 === t.length ? i : `${i}${s}${n}`;
    if (((e = this.#U.get(r)), e)) return (this.#U.set(t, e), e);
    const a = `g_${this.#fs}_transfer_map_${this.#O++}`,
      o = this.#xs(a);
    (this.#U.set(t, o), this.#U.set(r, o));
    const l = this.#Ss(a);
    return (this.#Es(i, s, n, l), o);
  }
  addHCMFilter(t, e) {
    const i = `${t}-${e}`,
      s = "base";
    let n = this.#ys.get(s);
    if (n?.key === i) return n.url;
    if (
      (n
        ? (n.filter?.remove(), (n.key = i), (n.url = "none"), (n.filter = null))
        : ((n = { key: i, url: "none", filter: null }), this.#ys.set(s, n)),
      !t || !e)
    )
      return n.url;
    const r = this.#Cs(t);
    t = F.makeHexColor(...r);
    const a = this.#Cs(e);
    if (
      ((e = F.makeHexColor(...a)),
      (this.#ws.style.color = ""),
      ("#000000" === t && "#ffffff" === e) || t === e)
    )
      return n.url;
    const o = new Array(256);
    for (let u = 0; u <= 255; u++) {
      const t = u / 255;
      o[u] = t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
    }
    const l = o.join(","),
      h = `g_${this.#fs}_hcm_filter`,
      c = (n.filter = this.#Ss(h));
    (this.#Es(l, l, l, c), this.#_s(c));
    const d = (t, e) => {
      const i = r[t] / 255,
        s = a[t] / 255,
        n = new Array(e + 1);
      for (let r = 0; r <= e; r++) n[r] = i + (r / e) * (s - i);
      return n.join(",");
    };
    return (
      this.#Es(d(0, 5), d(1, 5), d(2, 5), c),
      (n.url = this.#xs(h)),
      n.url
    );
  }
  addAlphaFilter(t) {
    let e = this.#U.get(t);
    if (e) return e;
    const [i] = this.#As([t]),
      s = `alpha_${i}`;
    if (((e = this.#U.get(s)), e)) return (this.#U.set(t, e), e);
    const n = `g_${this.#fs}_alpha_map_${this.#O++}`,
      r = this.#xs(n);
    (this.#U.set(t, r), this.#U.set(s, r));
    const a = this.#Ss(n);
    return (this.#Ts(i, a), r);
  }
  addLuminosityFilter(t) {
    let e,
      i,
      s = this.#U.get(t || "luminosity");
    if (s) return s;
    if (
      (t
        ? (([e] = this.#As([t])), (i = `luminosity_${e}`))
        : (i = "luminosity"),
      (s = this.#U.get(i)),
      s)
    )
      return (this.#U.set(t, s), s);
    const n = `g_${this.#fs}_luminosity_map_${this.#O++}`,
      r = this.#xs(n);
    (this.#U.set(t, r), this.#U.set(i, r));
    const a = this.#Ss(n);
    return (this.#Ms(a), t && this.#Ts(e, a), r);
  }
  addHighlightHCMFilter(t, e, i, s, n) {
    const r = `${e}-${i}-${s}-${n}`;
    let a = this.#ys.get(t);
    if (a?.key === r) return a.url;
    if (
      (a
        ? (a.filter?.remove(), (a.key = r), (a.url = "none"), (a.filter = null))
        : ((a = { key: r, url: "none", filter: null }), this.#ys.set(t, a)),
      !e || !i)
    )
      return a.url;
    const [o, l] = [e, i].map(this.#Cs.bind(this));
    let h = Math.round(0.2126 * o[0] + 0.7152 * o[1] + 0.0722 * o[2]),
      c = Math.round(0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]),
      [d, u] = [s, n].map(this.#Cs.bind(this));
    (c < h && ([h, c, d, u] = [c, h, u, d]), (this.#ws.style.color = ""));
    const p = (t, e, i) => {
        const s = new Array(256),
          n = (c - h) / i,
          r = t / 255,
          a = (e - t) / (255 * i);
        let o = 0;
        for (let l = 0; l <= i; l++) {
          const t = Math.round(h + l * n),
            e = r + l * a;
          for (let i = o; i <= t; i++) s[i] = e;
          o = t + 1;
        }
        for (let l = o; l < 256; l++) s[l] = s[o - 1];
        return s.join(",");
      },
      g = `g_${this.#fs}_hcm_${t}_filter`,
      m = (a.filter = this.#Ss(g));
    return (
      this.#_s(m),
      this.#Es(p(d[0], u[0], 5), p(d[1], u[1], 5), p(d[2], u[2], 5), m),
      (a.url = this.#xs(g)),
      a.url
    );
  }
  destroy(t = !1) {
    (t && this.#vs?.size) ||
      (this.#ms?.parentNode.parentNode.remove(),
      (this.#ms = null),
      this.#gs?.clear(),
      (this.#gs = null),
      this.#vs?.clear(),
      (this.#vs = null),
      (this.#O = 0));
  }
  #Ms(t) {
    const e = this.#bs.createElementNS(X, "feColorMatrix");
    (e.setAttribute("type", "matrix"),
      e.setAttribute(
        "values",
        "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.3 0.59 0.11 0 0",
      ),
      t.append(e));
  }
  #_s(t) {
    const e = this.#bs.createElementNS(X, "feColorMatrix");
    (e.setAttribute("type", "matrix"),
      e.setAttribute(
        "values",
        "0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0.2126 0.7152 0.0722 0 0 0 0 0 1 0",
      ),
      t.append(e));
  }
  #Ss(t) {
    const e = this.#bs.createElementNS(X, "filter");
    return (
      e.setAttribute("color-interpolation-filters", "sRGB"),
      e.setAttribute("id", t),
      this.#ws.append(e),
      e
    );
  }
  #Ds(t, e, i) {
    const s = this.#bs.createElementNS(X, e);
    (s.setAttribute("type", "discrete"),
      s.setAttribute("tableValues", i),
      t.append(s));
  }
  #Es(t, e, i, s) {
    const n = this.#bs.createElementNS(X, "feComponentTransfer");
    (s.append(n),
      this.#Ds(n, "feFuncR", t),
      this.#Ds(n, "feFuncG", e),
      this.#Ds(n, "feFuncB", i));
  }
  #Ts(t, e) {
    const i = this.#bs.createElementNS(X, "feComponentTransfer");
    (e.append(i), this.#Ds(i, "feFuncA", t));
  }
  #Cs(t) {
    return (
      (this.#ws.style.color = t),
      lt(getComputedStyle(this.#ws).getPropertyValue("color"))
    );
  }
}
class ge {
  constructor({ baseUrl: t = null }) {
    this.baseUrl = t;
  }
  async fetch({ filename: t }) {
    if (!this.baseUrl)
      throw new Error(
        "Ensure that the `standardFontDataUrl` API parameter is provided.",
      );
    if (!t) throw new Error("Font filename must be specified.");
    const e = `${this.baseUrl}${t}`;
    return this._fetch(e).catch((t) => {
      throw new Error(`Unable to load font data at: ${e}`);
    });
  }
  async _fetch(t) {
    y("Abstract method `_fetch` called.");
  }
}
class me extends ge {
  async _fetch(t) {
    return K(t, "bytes");
  }
}
class fe {
  constructor({ baseUrl: t = null }) {
    this.baseUrl = t;
  }
  async fetch({ filename: t }) {
    if (!this.baseUrl)
      throw new Error("Ensure that the `wasmUrl` API parameter is provided.");
    if (!t) throw new Error("Wasm filename must be specified.");
    const e = `${this.baseUrl}${t}`;
    return this._fetch(e).catch((t) => {
      throw new Error(`Unable to load wasm data at: ${e}`);
    });
  }
  async _fetch(t) {
    y("Abstract method `_fetch` called.");
  }
}
class be extends fe {
  async _fetch(t) {
    return K(t, "bytes");
  }
}
if (s) {
  let t;
  try {
    const e = process.getBuiltinModule("module").createRequire(import.meta.url);
    try {
      t = e("@napi-rs/canvas");
    } catch (bn) {}
  } catch (bn) {}
  (globalThis.DOMMatrix ||
    (t?.DOMMatrix && (globalThis.DOMMatrix = t.DOMMatrix)),
    globalThis.ImageData ||
      (t?.ImageData && (globalThis.ImageData = t.ImageData)),
    globalThis.Path2D || (t?.Path2D && (globalThis.Path2D = t.Path2D)),
    globalThis.navigator?.language ||
      (globalThis.navigator = {
        language: "en-US",
        platform: "",
        userAgent: "",
      }));
}
async function ve(t) {
  const e = process.getBuiltinModule("fs"),
    i = await e.promises.readFile(t);
  return new Uint8Array(i);
}
class ye extends ue {}
class we extends le {
  _createCanvas(t, e) {
    return process
      .getBuiltinModule("module")
      .createRequire(import.meta.url)("@napi-rs/canvas")
      .createCanvas(t, e);
  }
}
class Ae extends ce {
  async _fetch(t) {
    return ve(t);
  }
}
class xe extends ge {
  async _fetch(t) {
    return ve(t);
  }
}
class Se extends fe {
  async _fetch(t) {
    return ve(t);
  }
}
i(7588);
const Ee = "__forcedDependency",
  { floor: Ce, ceil: _e } = Math;
function Te(t, e, i, s, n, r) {
  ((t[4 * e + 0] = Math.min(t[4 * e + 0], i)),
    (t[4 * e + 1] = Math.min(t[4 * e + 1], s)),
    (t[4 * e + 2] = Math.max(t[4 * e + 2], n)),
    (t[4 * e + 3] = Math.max(t[4 * e + 3], r)));
}
const Me = new Uint32Array(new Uint8Array([255, 255, 0, 0]).buffer)[0];
class De {
  #Ps;
  #ks;
  constructor(t, e) {
    ((this.#Ps = t), (this.#ks = e));
  }
  get length() {
    return this.#Ps.length;
  }
  isEmpty(t) {
    return this.#Ps[t] === Me;
  }
  minX(t) {
    return this.#ks[4 * t + 0] / 256;
  }
  minY(t) {
    return this.#ks[4 * t + 1] / 256;
  }
  maxX(t) {
    return (this.#ks[4 * t + 2] + 1) / 256;
  }
  maxY(t) {
    return (this.#ks[4 * t + 3] + 1) / 256;
  }
}
const Pe = (t, e) =>
  t?.getOrInsertComputed(e, () => ({
    dependencies: new Set(),
    isRenderingOperation: !1,
  }));
class ke {
  #Is = { __proto__: null };
  #Rs = {
    __proto__: null,
    transform: [],
    moveText: [],
    sameLineText: [],
    [Ee]: [],
  };
  #Bs = new Map();
  #Fs = [];
  #Ls = [];
  #Os = [[1, 0, 0, 1, 0, 0]];
  #Ns = [-1 / 0, -1 / 0, 1 / 0, 1 / 0];
  #Us = new Float64Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
  #zs = -1;
  #Hs = new Set();
  #js = new Map();
  #Gs = new Map();
  #Vs;
  #Ws;
  #$s;
  #Ps;
  #Xs;
  constructor(t, e, i = !1) {
    ((this.#Vs = t.width),
      (this.#Ws = t.height),
      this.#qs(e),
      i && (this.#Xs = new Map()));
  }
  growOperationsCount(t) {
    t >= this.#Ps.length && this.#qs(t, this.#Ps);
  }
  #qs(t, e) {
    const i = new ArrayBuffer(4 * t);
    ((this.#$s = new Uint8ClampedArray(i)),
      (this.#Ps = new Uint32Array(i)),
      e && e.length > 0
        ? (this.#Ps.set(e), this.#Ps.fill(Me, e.length))
        : this.#Ps.fill(Me));
  }
  save(t) {
    return (
      (this.#Is = { __proto__: this.#Is }),
      (this.#Rs = {
        __proto__: this.#Rs,
        transform: { __proto__: this.#Rs.transform },
        moveText: { __proto__: this.#Rs.moveText },
        sameLineText: { __proto__: this.#Rs.sameLineText },
        [Ee]: { __proto__: this.#Rs[Ee] },
      }),
      (this.#Ns = { __proto__: this.#Ns }),
      this.#Fs.push(t),
      this
    );
  }
  restore(t) {
    const e = Object.getPrototypeOf(this.#Is);
    if (null === e) return this;
    ((this.#Is = e),
      (this.#Rs = Object.getPrototypeOf(this.#Rs)),
      (this.#Ns = Object.getPrototypeOf(this.#Ns)));
    const i = this.#Fs.pop();
    return (
      void 0 !== i &&
        (Pe(this.#Xs, t)?.dependencies.add(i), (this.#Ps[t] = this.#Ps[i])),
      this
    );
  }
  recordOpenMarker(t) {
    return (this.#Fs.push(t), this);
  }
  getOpenMarker() {
    return 0 === this.#Fs.length ? null : this.#Fs.at(-1);
  }
  recordCloseMarker(t) {
    const e = this.#Fs.pop();
    return (
      void 0 !== e &&
        (Pe(this.#Xs, t)?.dependencies.add(e), (this.#Ps[t] = this.#Ps[e])),
      this
    );
  }
  beginMarkedContent(t) {
    return (this.#Ls.push(t), this);
  }
  endMarkedContent(t) {
    const e = this.#Ls.pop();
    return (
      void 0 !== e &&
        (Pe(this.#Xs, t)?.dependencies.add(e), (this.#Ps[t] = this.#Ps[e])),
      this
    );
  }
  pushBaseTransform(t) {
    return (
      this.#Os.push(F.multiplyByDOMMatrix(this.#Os.at(-1), t.getTransform())),
      this
    );
  }
  popBaseTransform() {
    return (this.#Os.length > 1 && this.#Os.pop(), this);
  }
  recordSimpleData(t, e) {
    return ((this.#Is[t] = e), this);
  }
  recordIncrementalData(t, e) {
    return (this.#Rs[t].push(e), this);
  }
  resetIncrementalData(t, e) {
    return ((this.#Rs[t].length = 0), this);
  }
  recordNamedData(t, e) {
    return (this.#Bs.set(t, e), this);
  }
  recordSimpleDataFromNamed(t, e, i) {
    this.#Is[t] = this.#Bs.get(e) ?? i;
  }
  recordFutureForcedDependency(t, e) {
    return (this.recordIncrementalData(Ee, e), this);
  }
  inheritSimpleDataAsFutureForcedDependencies(t) {
    for (const e of t)
      e in this.#Is && this.recordFutureForcedDependency(e, this.#Is[e]);
    return this;
  }
  inheritPendingDependenciesAsFutureForcedDependencies() {
    for (const t of this.#Hs) this.recordFutureForcedDependency(Ee, t);
    return this;
  }
  resetBBox(t) {
    return (
      this.#zs !== t &&
        ((this.#zs = t),
        (this.#Us[0] = 1 / 0),
        (this.#Us[1] = 1 / 0),
        (this.#Us[2] = -1 / 0),
        (this.#Us[3] = -1 / 0)),
      this
    );
  }
  recordClipBox(t, e, i, s, n, r) {
    const a = F.multiplyByDOMMatrix(this.#Os.at(-1), e.getTransform()),
      o = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    F.axialAlignedBoundingBox([i, n, s, r], a, o);
    const l = F.intersect(this.#Ns, o);
    return (
      l
        ? ((this.#Ns[0] = l[0]),
          (this.#Ns[1] = l[1]),
          (this.#Ns[2] = l[2]),
          (this.#Ns[3] = l[3]))
        : ((this.#Ns[0] = this.#Ns[1] = 1 / 0),
          (this.#Ns[2] = this.#Ns[3] = -1 / 0)),
      this
    );
  }
  recordBBox(t, e, i, s, n, r) {
    const a = this.#Ns;
    if (a[0] === 1 / 0) return this;
    const o = F.multiplyByDOMMatrix(this.#Os.at(-1), e.getTransform());
    if (a[0] === -1 / 0)
      return (F.axialAlignedBoundingBox([i, n, s, r], o, this.#Us), this);
    const l = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
    return (
      F.axialAlignedBoundingBox([i, n, s, r], o, l),
      (this.#Us[0] = Math.min(this.#Us[0], Math.max(l[0], a[0]))),
      (this.#Us[1] = Math.min(this.#Us[1], Math.max(l[1], a[1]))),
      (this.#Us[2] = Math.max(this.#Us[2], Math.min(l[2], a[2]))),
      (this.#Us[3] = Math.max(this.#Us[3], Math.min(l[3], a[3]))),
      this
    );
  }
  recordCharacterBBox(t, e, i, s = 1, n = 0, r = 0, a) {
    const o = i.bbox;
    let l, h;
    if (
      o &&
      ((l = o[2] !== o[0] && o[3] !== o[1] && this.#Gs.get(i)),
      !1 !== l &&
        ((h = [0, 0, 0, 0]),
        F.axialAlignedBoundingBox(o, i.fontMatrix, h),
        (1 === s && 0 === n && 0 === r) ||
          F.scaleMinMax([s, 0, 0, -s, n, r], h),
        l))
    )
      return this.recordBBox(t, e, h[0], h[2], h[1], h[3]);
    if (!a) return this.recordFullPageBBox(t);
    const c = a();
    return o &&
      h &&
      void 0 === l &&
      ((l =
        h[0] <= n - c.actualBoundingBoxLeft &&
        h[2] >= n + c.actualBoundingBoxRight &&
        h[1] <= r - c.actualBoundingBoxAscent &&
        h[3] >= r + c.actualBoundingBoxDescent),
      this.#Gs.set(i, l),
      l)
      ? this.recordBBox(t, e, h[0], h[2], h[1], h[3])
      : this.recordBBox(
          t,
          e,
          n - c.actualBoundingBoxLeft,
          n + c.actualBoundingBoxRight,
          r - c.actualBoundingBoxAscent,
          r + c.actualBoundingBoxDescent,
        );
  }
  recordFullPageBBox(t) {
    return (
      (this.#Us[0] = Math.max(0, this.#Ns[0])),
      (this.#Us[1] = Math.max(0, this.#Ns[1])),
      (this.#Us[2] = Math.min(this.#Vs, this.#Ns[2])),
      (this.#Us[3] = Math.min(this.#Ws, this.#Ns[3])),
      this
    );
  }
  getSimpleIndex(t) {
    return this.#Is[t];
  }
  recordDependencies(t, e) {
    const i = this.#Hs,
      s = this.#Is,
      n = this.#Rs;
    for (const r of e)
      r in this.#Is ? i.add(s[r]) : r in n && n[r].forEach(i.add, i);
    return this;
  }
  recordNamedDependency(t, e) {
    return (this.#Bs.has(e) && this.#Hs.add(this.#Bs.get(e)), this);
  }
  recordOperation(t, e = !1) {
    if ((this.recordDependencies(t, [Ee]), this.#Xs)) {
      const e = Pe(this.#Xs, t),
        { dependencies: i } = e;
      (this.#Hs.forEach(i.add, i),
        this.#Fs.forEach(i.add, i),
        this.#Ls.forEach(i.add, i),
        i.delete(t),
        (e.isRenderingOperation = !0));
    }
    if (this.#zs === t) {
      const i = Ce((256 * this.#Us[0]) / this.#Vs),
        s = Ce((256 * this.#Us[1]) / this.#Ws),
        n = _e((256 * this.#Us[2]) / this.#Vs),
        r = _e((256 * this.#Us[3]) / this.#Ws);
      Te(this.#$s, t, i, s, n, r);
      for (const e of this.#Hs) e !== t && Te(this.#$s, e, i, s, n, r);
      for (const e of this.#Fs) e !== t && Te(this.#$s, e, i, s, n, r);
      for (const e of this.#Ls) e !== t && Te(this.#$s, e, i, s, n, r);
      e || (this.#Hs.clear(), (this.#zs = -1));
    }
    return this;
  }
  recordShowTextOperation(t, e = !1) {
    const i = Array.from(this.#Hs);
    (this.recordOperation(t, e), this.recordIncrementalData("sameLineText", t));
    for (const s of i) this.recordIncrementalData("sameLineText", s);
    return this;
  }
  bboxToClipBoxDropOperation(t, e = !1) {
    return (
      this.#zs === t &&
        ((this.#zs = -1),
        (this.#Ns[0] = Math.max(this.#Ns[0], this.#Us[0])),
        (this.#Ns[1] = Math.max(this.#Ns[1], this.#Us[1])),
        (this.#Ns[2] = Math.min(this.#Ns[2], this.#Us[2])),
        (this.#Ns[3] = Math.min(this.#Ns[3], this.#Us[3])),
        e || this.#Hs.clear()),
      this
    );
  }
  _takePendingDependencies() {
    const t = this.#Hs;
    return ((this.#Hs = new Set()), t);
  }
  _extractOperation(t) {
    const e = this.#js.get(t);
    return (this.#js.delete(t), e);
  }
  _pushPendingDependencies(t) {
    for (const e of t) this.#Hs.add(e);
  }
  take() {
    return (this.#Gs.clear(), new De(this.#Ps, this.#$s));
  }
  takeDebugMetadata() {
    return this.#Xs;
  }
}
class Ie {
  #Ks;
  #Ys;
  #Js;
  #Qs = 0;
  #Zs = 0;
  constructor(t, e, i) {
    if (t instanceof Ie && t.#Js === !!i) return t;
    ((this.#Ks = t), (this.#Ys = e), (this.#Js = !!i));
  }
  growOperationsCount() {
    throw new Error("Unreachable");
  }
  save(t) {
    return (this.#Zs++, this.#Ks.save(this.#Ys), this);
  }
  restore(t) {
    return (this.#Zs > 0 && (this.#Ks.restore(this.#Ys), this.#Zs--), this);
  }
  recordOpenMarker(t) {
    return (this.#Qs++, this);
  }
  getOpenMarker() {
    return this.#Qs > 0 ? this.#Ys : this.#Ks.getOpenMarker();
  }
  recordCloseMarker(t) {
    return (this.#Qs--, this);
  }
  beginMarkedContent(t) {
    return this;
  }
  endMarkedContent(t) {
    return this;
  }
  pushBaseTransform(t) {
    return (this.#Ks.pushBaseTransform(t), this);
  }
  popBaseTransform() {
    return (this.#Ks.popBaseTransform(), this);
  }
  recordSimpleData(t, e) {
    return (this.#Ks.recordSimpleData(t, this.#Ys), this);
  }
  recordIncrementalData(t, e) {
    return (this.#Ks.recordIncrementalData(t, this.#Ys), this);
  }
  resetIncrementalData(t, e) {
    return (this.#Ks.resetIncrementalData(t, this.#Ys), this);
  }
  recordNamedData(t, e) {
    return this;
  }
  recordSimpleDataFromNamed(t, e, i) {
    return (this.#Ks.recordSimpleDataFromNamed(t, e, this.#Ys), this);
  }
  recordFutureForcedDependency(t, e) {
    return (this.#Ks.recordFutureForcedDependency(t, this.#Ys), this);
  }
  inheritSimpleDataAsFutureForcedDependencies(t) {
    return (this.#Ks.inheritSimpleDataAsFutureForcedDependencies(t), this);
  }
  inheritPendingDependenciesAsFutureForcedDependencies() {
    return (
      this.#Ks.inheritPendingDependenciesAsFutureForcedDependencies(),
      this
    );
  }
  resetBBox(t) {
    return (this.#Js || this.#Ks.resetBBox(this.#Ys), this);
  }
  recordClipBox(t, e, i, s, n, r) {
    return (this.#Js || this.#Ks.recordClipBox(this.#Ys, e, i, s, n, r), this);
  }
  recordBBox(t, e, i, s, n, r) {
    return (this.#Js || this.#Ks.recordBBox(this.#Ys, e, i, s, n, r), this);
  }
  recordCharacterBBox(t, e, i, s, n, r, a) {
    return (
      this.#Js || this.#Ks.recordCharacterBBox(this.#Ys, e, i, s, n, r, a),
      this
    );
  }
  recordFullPageBBox(t) {
    return (this.#Js || this.#Ks.recordFullPageBBox(this.#Ys), this);
  }
  getSimpleIndex(t) {
    return this.#Ks.getSimpleIndex(t);
  }
  recordDependencies(t, e) {
    return (this.#Ks.recordDependencies(this.#Ys, e), this);
  }
  recordNamedDependency(t, e) {
    return (this.#Ks.recordNamedDependency(this.#Ys, e), this);
  }
  recordOperation(t) {
    return (this.#Ks.recordOperation(this.#Ys, !0), this);
  }
  recordShowTextOperation(t) {
    return (this.#Ks.recordShowTextOperation(this.#Ys, !0), this);
  }
  bboxToClipBoxDropOperation(t) {
    return (
      this.#Js || this.#Ks.bboxToClipBoxDropOperation(this.#Ys, !0),
      this
    );
  }
  take() {
    throw new Error("Unreachable");
  }
  takeDebugMetadata() {
    throw new Error("Unreachable");
  }
}
const Re = [
    "path",
    "transform",
    "filter",
    "strokeColor",
    "strokeAlpha",
    "lineWidth",
    "lineCap",
    "lineJoin",
    "miterLimit",
    "dash",
  ],
  Be = [
    "path",
    "transform",
    "filter",
    "fillColor",
    "fillAlpha",
    "globalCompositeOperation",
    "SMask",
  ],
  Fe = [
    "transform",
    "SMask",
    "filter",
    "fillAlpha",
    "strokeAlpha",
    "globalCompositeOperation",
  ],
  Le = ["filter", "fillColor", "fillAlpha"],
  Oe = [
    "transform",
    "leading",
    "charSpacing",
    "wordSpacing",
    "hScale",
    "textRise",
    "moveText",
    "textMatrix",
    "font",
    "fontObj",
    "filter",
    "fillColor",
    "textRenderingMode",
    "SMask",
    "fillAlpha",
    "strokeAlpha",
    "globalCompositeOperation",
    "sameLineText",
  ],
  Ne = ["transform"],
  Ue = ["transform", "fillColor"],
  ze = "Fill",
  He = "Stroke",
  je = "Shading";
function Ge(t, e) {
  if (!e) return;
  const i = e[2] - e[0],
    s = e[3] - e[1],
    n = new Path2D();
  (n.rect(e[0], e[1], i, s), t.clip(n));
}
class Ve {
  isModifyingCurrentTransform() {
    return !1;
  }
  getPattern() {
    y("Abstract method `getPattern` called.");
  }
}
class We extends Ve {
  constructor(t) {
    (super(),
      (this._type = t[1]),
      (this._bbox = t[2]),
      (this._colorStops = t[3]),
      (this._p0 = t[4]),
      (this._p1 = t[5]),
      (this._r0 = t[6]),
      (this._r1 = t[7]),
      (this.matrix = null));
  }
  isOriginBased() {
    return (
      0 === this._p0[0] &&
      0 === this._p0[1] &&
      (!this.isRadial() || (0 === this._p1[0] && 0 === this._p1[1]))
    );
  }
  isRadial() {
    return "radial" === this._type;
  }
  _createGradient(t, e = null) {
    let i,
      s = this._p0,
      n = this._p1;
    if (
      (e &&
        ((s = s.slice()),
        (n = n.slice()),
        F.applyTransform(s, e),
        F.applyTransform(n, e)),
      "axial" === this._type)
    )
      i = t.createLinearGradient(s[0], s[1], n[0], n[1]);
    else if ("radial" === this._type) {
      let r = this._r0,
        a = this._r1;
      if (e) {
        const t = new Float32Array(2);
        (F.singularValueDecompose2dScale(e, t), (r *= t[0]), (a *= t[0]));
      }
      i = t.createRadialGradient(s[0], s[1], r, n[0], n[1], a);
    }
    for (const r of this._colorStops) i.addColorStop(r[0], r[1]);
    return i;
  }
  getPattern(t, e, i, s) {
    let n;
    if (s === He || s === ze) {
      if (this.isOriginBased()) {
        let s = F.transform(i, e.baseTransform);
        this.matrix && (s = F.transform(s, this.matrix));
        const n = 0.001,
          r = Math.hypot(s[0], s[1]),
          a = Math.hypot(s[2], s[3]),
          o = (s[0] * s[2] + s[1] * s[3]) / (r * a);
        if (Math.abs(o) < n) {
          if (!this.isRadial()) return this._createGradient(t, s);
          if (Math.abs(r - a) < n) return this._createGradient(t, s);
        }
      }
      const r = e.current.getClippedPathBoundingBox(s, ht(t)) || [0, 0, 0, 0],
        a = Math.ceil(r[2] - r[0]) || 1,
        o = Math.ceil(r[3] - r[1]) || 1,
        l = e.cachedCanvases.getCanvas("pattern", a, o),
        h = l.context;
      (h.clearRect(0, 0, h.canvas.width, h.canvas.height),
        h.beginPath(),
        h.rect(0, 0, h.canvas.width, h.canvas.height),
        h.translate(-r[0], -r[1]),
        (i = F.transform(i, [1, 0, 0, 1, r[0], r[1]])),
        h.transform(...e.baseTransform),
        this.matrix && h.transform(...this.matrix),
        Ge(h, this._bbox),
        (h.fillStyle = this._createGradient(h)),
        h.fill(),
        (n = t.createPattern(l.canvas, "no-repeat")));
      const c = new DOMMatrix(i);
      n.setTransform(c);
    } else (Ge(t, this._bbox), (n = this._createGradient(t)));
    return n;
  }
}
function $e(t, e, i, s, n, r, a, o) {
  const l = e.coords,
    h = e.colors,
    c = t.data,
    d = 4 * t.width;
  let u;
  (l[i + 1] > l[s + 1] &&
    ((u = i), (i = s), (s = u), (u = r), (r = a), (a = u)),
    l[s + 1] > l[n + 1] &&
      ((u = s), (s = n), (n = u), (u = a), (a = o), (o = u)),
    l[i + 1] > l[s + 1] &&
      ((u = i), (i = s), (s = u), (u = r), (r = a), (a = u)));
  const p = (l[i] + e.offsetX) * e.scaleX,
    g = (l[i + 1] + e.offsetY) * e.scaleY,
    m = (l[s] + e.offsetX) * e.scaleX,
    f = (l[s + 1] + e.offsetY) * e.scaleY,
    b = (l[n] + e.offsetX) * e.scaleX,
    v = (l[n + 1] + e.offsetY) * e.scaleY;
  if (g >= v) return;
  const y = h[r],
    w = h[r + 1],
    A = h[r + 2],
    x = h[a],
    S = h[a + 1],
    E = h[a + 2],
    C = h[o],
    _ = h[o + 1],
    T = h[o + 2],
    M = Math.round(g),
    D = Math.round(v);
  let P, k, I, R, B, F, L, O;
  for (let N = M; N <= D; N++) {
    if (N < f) {
      const t = N < g ? 0 : (g - N) / (g - f);
      ((P = p - (p - m) * t),
        (k = y - (y - x) * t),
        (I = w - (w - S) * t),
        (R = A - (A - E) * t));
    } else {
      let t;
      ((t = N > v ? 1 : f === v ? 0 : (f - N) / (f - v)),
        (P = m - (m - b) * t),
        (k = x - (x - C) * t),
        (I = S - (S - _) * t),
        (R = E - (E - T) * t));
    }
    let t;
    ((t = N < g ? 0 : N > v ? 1 : (g - N) / (g - v)),
      (B = p - (p - b) * t),
      (F = y - (y - C) * t),
      (L = w - (w - _) * t),
      (O = A - (A - T) * t));
    const e = Math.round(Math.min(P, B)),
      i = Math.round(Math.max(P, B));
    let s = d * N + 4 * e;
    for (let n = e; n <= i; n++)
      ((t = (P - n) / (P - B)),
        t < 0 ? (t = 0) : t > 1 && (t = 1),
        (c[s++] = (k - (k - F) * t) | 0),
        (c[s++] = (I - (I - L) * t) | 0),
        (c[s++] = (R - (R - O) * t) | 0),
        (c[s++] = 255));
  }
}
function Xe(t, e, i) {
  const s = e.coords,
    n = e.colors;
  let r, a;
  switch (e.type) {
    case 2:
      const o = e.verticesPerRow,
        l = Math.floor(s.length / o) - 1,
        h = o - 1;
      for (r = 0; r < l; r++) {
        let e = r * o;
        for (let r = 0; r < h; r++, e++)
          ($e(t, i, s[e], s[e + 1], s[e + o], n[e], n[e + 1], n[e + o]),
            $e(
              t,
              i,
              s[e + o + 1],
              s[e + 1],
              s[e + o],
              n[e + o + 1],
              n[e + 1],
              n[e + o],
            ));
      }
      break;
    case 1:
      for (r = 0, a = s.length; r < a; r += 3)
        $e(t, i, s[r], s[r + 1], s[r + 2], n[r], n[r + 1], n[r + 2]);
      break;
    default:
      throw new Error("illegal figure");
  }
}
class qe extends Ve {
  constructor(t) {
    (super(),
      (this._coords = t[2]),
      (this._colors = t[3]),
      (this._figures = t[4]),
      (this._bounds = t[5]),
      (this._bbox = t[6]),
      (this._background = t[7]),
      (this.matrix = null));
  }
  _createMeshCanvas(t, e, i) {
    const s = Math.floor(this._bounds[0]),
      n = Math.floor(this._bounds[1]),
      r = Math.ceil(this._bounds[2]) - s,
      a = Math.ceil(this._bounds[3]) - n,
      o = Math.min(Math.ceil(Math.abs(r * t[0] * 1.1)), 3e3),
      l = Math.min(Math.ceil(Math.abs(a * t[1] * 1.1)), 3e3),
      h = r / o,
      c = a / l,
      d = {
        coords: this._coords,
        colors: this._colors,
        offsetX: -s,
        offsetY: -n,
        scaleX: 1 / h,
        scaleY: 1 / c,
      },
      u = o + 4,
      p = l + 4,
      g = i.getCanvas("mesh", u, p),
      m = g.context,
      f = m.createImageData(o, l);
    if (e) {
      const t = f.data;
      for (let i = 0, s = t.length; i < s; i += 4)
        ((t[i] = e[0]), (t[i + 1] = e[1]), (t[i + 2] = e[2]), (t[i + 3] = 255));
    }
    for (const b of this._figures) Xe(f, b, d);
    return (
      m.putImageData(f, 2, 2),
      {
        canvas: g.canvas,
        offsetX: s - 2 * h,
        offsetY: n - 2 * c,
        scaleX: h,
        scaleY: c,
      }
    );
  }
  isModifyingCurrentTransform() {
    return !0;
  }
  getPattern(t, e, i, s) {
    Ge(t, this._bbox);
    const n = new Float32Array(2);
    if (s === je) F.singularValueDecompose2dScale(ht(t), n);
    else if (this.matrix) {
      F.singularValueDecompose2dScale(this.matrix, n);
      const [t, i] = n;
      (F.singularValueDecompose2dScale(e.baseTransform, n),
        (n[0] *= t),
        (n[1] *= i));
    } else F.singularValueDecompose2dScale(e.baseTransform, n);
    const r = this._createMeshCanvas(
      n,
      s === je ? null : this._background,
      e.cachedCanvases,
    );
    return (
      s !== je &&
        (t.setTransform(...e.baseTransform),
        this.matrix && t.transform(...this.matrix)),
      t.translate(r.offsetX, r.offsetY),
      t.scale(r.scaleX, r.scaleY),
      t.createPattern(r.canvas, "no-repeat")
    );
  }
}
class Ke extends Ve {
  getPattern() {
    return "hotpink";
  }
}
class Ye {
  static MAX_PATTERN_SIZE = 3e3;
  constructor(t, e, i, s) {
    ((this.color = t[1]),
      (this.operatorList = t[2]),
      (this.matrix = t[3]),
      (this.bbox = t[4]),
      (this.xstep = t[5]),
      (this.ystep = t[6]),
      (this.paintType = t[7]),
      (this.tilingType = t[8]),
      (this.ctx = e),
      (this.canvasGraphicsFactory = i),
      (this.baseTransform = s));
  }
  createPatternCanvas(t, e) {
    const {
      bbox: i,
      operatorList: s,
      paintType: n,
      tilingType: r,
      color: a,
      canvasGraphicsFactory: o,
    } = this;
    let { xstep: l, ystep: h } = this;
    ((l = Math.abs(l)), (h = Math.abs(h)));
    const c = i[0],
      d = i[1],
      u = i[2],
      p = i[3],
      g = u - c,
      m = p - d,
      f = new Float32Array(2);
    F.singularValueDecompose2dScale(this.matrix, f);
    const [b, v] = f;
    F.singularValueDecompose2dScale(this.baseTransform, f);
    const y = b * f[0],
      w = v * f[1];
    let A = g,
      x = m,
      S = !1,
      E = !1;
    const C = Math.ceil(l * y),
      _ = Math.ceil(h * w);
    (C >= Math.ceil(g * y) ? (A = l) : (S = !0),
      _ >= Math.ceil(m * w) ? (x = h) : (E = !0));
    const T = this.getSizeAndScale(A, this.ctx.canvas.width, y),
      M = this.getSizeAndScale(x, this.ctx.canvas.height, w),
      D = t.cachedCanvases.getCanvas("pattern", T.size, M.size),
      P = D.context,
      k = o.createCanvasGraphics(P, e);
    if (
      ((k.groupLevel = t.groupLevel),
      this.setFillAndStrokeStyleToContext(k, n, a),
      P.translate(-T.scale * c, -M.scale * d),
      k.transform(0, T.scale, 0, 0, M.scale, 0, 0),
      P.save(),
      k.dependencyTracker?.save(),
      this.clipBbox(k, c, d, u, p),
      (k.baseTransform = ht(k.ctx)),
      k.executeOperatorList(s),
      k.endDrawing(),
      k.dependencyTracker?.restore(),
      P.restore(),
      S || E)
    ) {
      const e = D.canvas;
      (S && (A = l), E && (x = h));
      const i = this.getSizeAndScale(A, this.ctx.canvas.width, y),
        s = this.getSizeAndScale(x, this.ctx.canvas.height, w),
        n = i.size,
        r = s.size,
        a = t.cachedCanvases.getCanvas("pattern-workaround", n, r),
        o = a.context,
        u = S ? Math.floor(g / l) : 0,
        p = E ? Math.floor(m / h) : 0;
      for (let t = 0; t <= u; t++)
        for (let i = 0; i <= p; i++)
          o.drawImage(e, n * t, r * i, n, r, 0, 0, n, r);
      return {
        canvas: a.canvas,
        scaleX: i.scale,
        scaleY: s.scale,
        offsetX: c,
        offsetY: d,
      };
    }
    return {
      canvas: D.canvas,
      scaleX: T.scale,
      scaleY: M.scale,
      offsetX: c,
      offsetY: d,
    };
  }
  getSizeAndScale(t, e, i) {
    const s = Math.max(Ye.MAX_PATTERN_SIZE, e);
    let n = Math.ceil(t * i);
    return (n >= s ? (n = s) : (i = n / t), { scale: i, size: n });
  }
  clipBbox(t, e, i, s, n) {
    const r = s - e,
      a = n - i;
    (t.ctx.rect(e, i, r, a),
      F.axialAlignedBoundingBox([e, i, s, n], ht(t.ctx), t.current.minMax),
      t.clip(),
      t.endPath());
  }
  setFillAndStrokeStyleToContext(t, e, i) {
    const s = t.ctx,
      n = t.current;
    switch (e) {
      case 1:
        const { fillStyle: t, strokeStyle: r } = this.ctx;
        ((s.fillStyle = n.fillColor = t), (s.strokeStyle = n.strokeColor = r));
        break;
      case 2:
        ((s.fillStyle = s.strokeStyle = i), (n.fillColor = n.strokeColor = i));
        break;
      default:
        throw new P(`Unsupported paint type: ${e}`);
    }
  }
  isModifyingCurrentTransform() {
    return !1;
  }
  getPattern(t, e, i, s, n) {
    let r = i;
    s !== je &&
      ((r = F.transform(r, e.baseTransform)),
      this.matrix && (r = F.transform(r, this.matrix)));
    const a = this.createPatternCanvas(e, n);
    let o = new DOMMatrix(r);
    ((o = o.translate(a.offsetX, a.offsetY)),
      (o = o.scale(1 / a.scaleX, 1 / a.scaleY)));
    const l = t.createPattern(a.canvas, "repeat");
    return (l.setTransform(o), l);
  }
}
function Je({
  src: t,
  srcPos: e = 0,
  dest: i,
  width: s,
  height: n,
  nonBlackColor: r = 4294967295,
  inverseDecode: a = !1,
}) {
  const o = R.isLittleEndian ? 4278190080 : 255,
    [l, h] = a ? [r, o] : [o, r],
    c = s >> 3,
    d = 7 & s,
    u = l ^ h,
    p = t.length;
  i = new Uint32Array(i.buffer);
  let g = 0;
  for (let m = 0; m < n; ++m) {
    for (const n = e + c; e < n; ++e, g += 8) {
      const s = t[e];
      ((i[g] = l ^ (-((s >> 7) & 1) & u)),
        (i[g + 1] = l ^ (-((s >> 6) & 1) & u)),
        (i[g + 2] = l ^ (-((s >> 5) & 1) & u)),
        (i[g + 3] = l ^ (-((s >> 4) & 1) & u)),
        (i[g + 4] = l ^ (-((s >> 3) & 1) & u)),
        (i[g + 5] = l ^ (-((s >> 2) & 1) & u)),
        (i[g + 6] = l ^ (-((s >> 1) & 1) & u)),
        (i[g + 7] = l ^ (-(1 & s) & u)));
    }
    if (0 === d) continue;
    const s = e < p ? t[e++] : 255;
    for (let t = 0; t < d; ++t, ++g) i[g] = l ^ (-((s >> (7 - t)) & 1) & u);
  }
  return { srcPos: e, destPos: g };
}
const Qe = 16,
  Ze = new DOMMatrix(),
  ti = new Float32Array(2),
  ei = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]);
class ii {
  constructor(t) {
    ((this.canvasFactory = t), (this.cache = Object.create(null)));
  }
  getCanvas(t, e, i) {
    let s;
    return (
      void 0 !== this.cache[t]
        ? ((s = this.cache[t]), this.canvasFactory.reset(s, e, i))
        : ((s = this.canvasFactory.create(e, i)), (this.cache[t] = s)),
      s
    );
  }
  delete(t) {
    delete this.cache[t];
  }
  clear() {
    for (const t in this.cache) {
      const e = this.cache[t];
      (this.canvasFactory.destroy(e), delete this.cache[t]);
    }
  }
}
function si(t, e, i, s, n, r, a, o, l, h) {
  const [c, d, u, p, g, m] = ht(t);
  if (0 === d && 0 === u) {
    const f = a * c + g,
      b = Math.round(f),
      v = o * p + m,
      y = Math.round(v),
      w = (a + l) * c + g,
      A = Math.abs(Math.round(w) - b) || 1,
      x = (o + h) * p + m,
      S = Math.abs(Math.round(x) - y) || 1;
    return (
      t.setTransform(Math.sign(c), 0, 0, Math.sign(p), b, y),
      t.drawImage(e, i, s, n, r, 0, 0, A, S),
      t.setTransform(c, d, u, p, g, m),
      [A, S]
    );
  }
  if (0 === c && 0 === p) {
    const f = o * u + g,
      b = Math.round(f),
      v = a * d + m,
      y = Math.round(v),
      w = (o + h) * u + g,
      A = Math.abs(Math.round(w) - b) || 1,
      x = (a + l) * d + m,
      S = Math.abs(Math.round(x) - y) || 1;
    return (
      t.setTransform(0, Math.sign(d), Math.sign(u), 0, b, y),
      t.drawImage(e, i, s, n, r, 0, 0, S, A),
      t.setTransform(c, d, u, p, g, m),
      [S, A]
    );
  }
  return (
    t.drawImage(e, i, s, n, r, a, o, l, h),
    [Math.hypot(c, d) * l, Math.hypot(u, p) * h]
  );
}
class ni {
  alphaIsShape = !1;
  fontSize = 0;
  fontSizeScale = 1;
  textMatrix = null;
  textMatrixScale = 1;
  fontMatrix = n;
  leading = 0;
  x = 0;
  y = 0;
  lineX = 0;
  lineY = 0;
  charSpacing = 0;
  wordSpacing = 0;
  textHScale = 1;
  textRenderingMode = 0;
  textRise = 0;
  fillColor = "#000000";
  strokeColor = "#000000";
  patternFill = !1;
  patternStroke = !1;
  fillAlpha = 1;
  strokeAlpha = 1;
  lineWidth = 1;
  activeSMask = null;
  transferMaps = "none";
  constructor(t, e, i) {
    (i?.(this),
      (this.clipBox = new Float32Array([0, 0, t, e])),
      (this.minMax = ei.slice()));
  }
  clone() {
    const t = Object.create(this);
    return (
      (t.clipBox = this.clipBox.slice()),
      (t.minMax = this.minMax.slice()),
      t
    );
  }
  getPathBoundingBox(t = ze, e = null) {
    const i = this.minMax.slice();
    if (t === He) {
      (e || y("Stroke bounding box must include transform."),
        F.singularValueDecompose2dScale(e, ti));
      const t = (ti[0] * this.lineWidth) / 2,
        s = (ti[1] * this.lineWidth) / 2;
      ((i[0] -= t), (i[1] -= s), (i[2] += t), (i[3] += s));
    }
    return i;
  }
  updateClipFromPath() {
    const t = F.intersect(this.clipBox, this.getPathBoundingBox());
    this.startNewPathAndClipBox(t || [0, 0, 0, 0]);
  }
  isEmptyClip() {
    return this.minMax[0] === 1 / 0;
  }
  startNewPathAndClipBox(t) {
    (this.clipBox.set(t, 0), this.minMax.set(ei, 0));
  }
  getClippedPathBoundingBox(t = ze, e = null) {
    return F.intersect(this.clipBox, this.getPathBoundingBox(t, e));
  }
}
function ri(t, e) {
  if (e instanceof ImageData) return void t.putImageData(e, 0, 0);
  const i = e.height,
    s = e.width,
    n = i % Qe,
    r = (i - n) / Qe,
    a = 0 === n ? r : r + 1,
    o = t.createImageData(s, Qe);
  let l,
    h = 0;
  const c = e.data,
    u = o.data;
  let p, g, m, f;
  if (e.kind === d.GRAYSCALE_1BPP) {
    const e = c.byteLength,
      i = new Uint32Array(u.buffer, 0, u.byteLength >> 2),
      d = i.length,
      f = (s + 7) >> 3,
      b = 4294967295,
      v = R.isLittleEndian ? 4278190080 : 255;
    for (p = 0; p < a; p++) {
      for (m = p < r ? Qe : n, l = 0, g = 0; g < m; g++) {
        const t = e - h;
        let n = 0;
        const r = t > f ? s : 8 * t - 7,
          a = -8 & r;
        let o = 0,
          d = 0;
        for (; n < a; n += 8)
          ((d = c[h++]),
            (i[l++] = 128 & d ? b : v),
            (i[l++] = 64 & d ? b : v),
            (i[l++] = 32 & d ? b : v),
            (i[l++] = 16 & d ? b : v),
            (i[l++] = 8 & d ? b : v),
            (i[l++] = 4 & d ? b : v),
            (i[l++] = 2 & d ? b : v),
            (i[l++] = 1 & d ? b : v));
        for (; n < r; n++)
          (0 === o && ((d = c[h++]), (o = 128)),
            (i[l++] = d & o ? b : v),
            (o >>= 1));
      }
      for (; l < d; ) i[l++] = 0;
      t.putImageData(o, 0, p * Qe);
    }
  } else if (e.kind === d.RGBA_32BPP) {
    for (g = 0, f = s * Qe * 4, p = 0; p < r; p++)
      (u.set(c.subarray(h, h + f)),
        (h += f),
        t.putImageData(o, 0, g),
        (g += Qe));
    p < a &&
      ((f = s * n * 4), u.set(c.subarray(h, h + f)), t.putImageData(o, 0, g));
  } else {
    if (e.kind !== d.RGB_24BPP) throw new Error(`bad image kind: ${e.kind}`);
    for (m = Qe, f = s * m, p = 0; p < a; p++) {
      for (p >= r && ((m = n), (f = s * m)), l = 0, g = f; g--; )
        ((u[l++] = c[h++]),
          (u[l++] = c[h++]),
          (u[l++] = c[h++]),
          (u[l++] = 255));
      t.putImageData(o, 0, p * Qe);
    }
  }
}
function ai(t, e) {
  if (e.bitmap) return void t.drawImage(e.bitmap, 0, 0);
  const i = e.height,
    s = e.width,
    n = i % Qe,
    r = (i - n) / Qe,
    a = 0 === n ? r : r + 1,
    o = t.createImageData(s, Qe);
  let l = 0;
  const h = e.data,
    c = o.data;
  for (let d = 0; d < a; d++) {
    const e = d < r ? Qe : n;
    (({ srcPos: l } = Je({
      src: h,
      srcPos: l,
      dest: c,
      width: s,
      height: e,
      nonBlackColor: 0,
    })),
      t.putImageData(o, 0, d * Qe));
  }
}
function oi(t, e) {
  const i = [
    "strokeStyle",
    "fillStyle",
    "fillRule",
    "globalAlpha",
    "lineWidth",
    "lineCap",
    "lineJoin",
    "miterLimit",
    "globalCompositeOperation",
    "font",
    "filter",
  ];
  for (const s of i) void 0 !== t[s] && (e[s] = t[s]);
  void 0 !== t.setLineDash &&
    (e.setLineDash(t.getLineDash()), (e.lineDashOffset = t.lineDashOffset));
}
function li(t) {
  ((t.strokeStyle = t.fillStyle = "#000000"),
    (t.fillRule = "nonzero"),
    (t.globalAlpha = 1),
    (t.lineWidth = 1),
    (t.lineCap = "butt"),
    (t.lineJoin = "miter"),
    (t.miterLimit = 10),
    (t.globalCompositeOperation = "source-over"),
    (t.font = "10px sans-serif"),
    void 0 !== t.setLineDash && (t.setLineDash([]), (t.lineDashOffset = 0)));
  const { filter: e } = t;
  "none" !== e && "" !== e && (t.filter = "none");
}
function hi(t, e) {
  if (e) return !0;
  F.singularValueDecompose2dScale(t, ti);
  const i = Math.fround(ut.pixelRatio * q.PDF_TO_CSS_UNITS);
  return ti[0] <= i && ti[1] <= i;
}
const ci = ["butt", "round", "square"],
  di = ["miter", "round", "bevel"],
  ui = {},
  pi = {};
class gi {
  constructor(
    t,
    e,
    i,
    s,
    n,
    { optionalContentConfig: r, markedContentStack: a = null },
    o,
    l,
    h,
  ) {
    ((this.ctx = t),
      (this.current = new ni(this.ctx.canvas.width, this.ctx.canvas.height)),
      (this.stateStack = []),
      (this.pendingClip = null),
      (this.pendingEOFill = !1),
      (this.commonObjs = e),
      (this.objs = i),
      (this.canvasFactory = s),
      (this.filterFactory = n),
      (this.groupStack = []),
      (this.baseTransform = null),
      (this.baseTransformStack = []),
      (this.groupLevel = 0),
      (this.smaskStack = []),
      (this.smaskCounter = 0),
      (this.tempSMask = null),
      (this.suspendedCtx = null),
      (this.contentVisible = !0),
      (this.markedContentStack = a || []),
      (this.optionalContentConfig = r),
      (this.cachedCanvases = new ii(this.canvasFactory)),
      (this.cachedPatterns = new Map()),
      (this.annotationCanvasMap = o),
      (this.viewportScale = 1),
      (this.outputScaleX = 1),
      (this.outputScaleY = 1),
      (this.pageColors = l),
      (this._cachedScaleForStroking = [-1, 0]),
      (this._cachedGetSinglePixelWidth = null),
      (this._cachedBitmapsMap = new Map()),
      (this.dependencyTracker = h ?? null));
  }
  getObject(t, e, i = null) {
    return "string" == typeof e
      ? (this.dependencyTracker?.recordNamedDependency(t, e),
        e.startsWith("g_") ? this.commonObjs.get(e) : this.objs.get(e))
      : i;
  }
  beginDrawing({
    transform: t,
    viewport: e,
    transparency: i = !1,
    background: s = null,
  }) {
    const n = this.ctx.canvas.width,
      r = this.ctx.canvas.height,
      a = this.ctx.fillStyle;
    if (
      ((this.ctx.fillStyle = s || "#ffffff"),
      this.ctx.fillRect(0, 0, n, r),
      (this.ctx.fillStyle = a),
      i)
    ) {
      const t = this.cachedCanvases.getCanvas("transparent", n, r);
      ((this.compositeCtx = this.ctx),
        (this.transparentCanvas = t.canvas),
        (this.ctx = t.context),
        this.ctx.save(),
        this.ctx.transform(...ht(this.compositeCtx)));
    }
    (this.ctx.save(),
      li(this.ctx),
      t &&
        (this.ctx.transform(...t),
        (this.outputScaleX = t[0]),
        (this.outputScaleY = t[0])),
      this.ctx.transform(...e.transform),
      (this.viewportScale = e.scale),
      (this.baseTransform = ht(this.ctx)));
  }
  executeOperatorList(t, e, i, s, n) {
    const r = t.argsArray,
      a = t.fnArray;
    let o = e || 0;
    const l = r.length;
    if (l === o) return o;
    const h = l - o > 10 && "function" == typeof i,
      c = h ? Date.now() + 15 : 0;
    let d = 0;
    const u = this.commonObjs,
      p = this.objs;
    let m, f;
    for (;;) {
      if (void 0 !== s && o === s.nextBreakPoint) return (s.breakIt(o, i), o);
      if (!n || n(o))
        if (((m = a[o]), (f = r[o] ?? null), m !== g.dependency))
          null === f ? this[m](o) : this[m](o, ...f);
        else
          for (const t of f) {
            this.dependencyTracker?.recordNamedData(t, o);
            const e = t.startsWith("g_") ? u : p;
            if (!e.has(t)) return (e.get(t, i), o);
          }
      if ((o++, o === l)) return o;
      if (h && ++d > 10) {
        if (Date.now() > c) return (i(), o);
        d = 0;
      }
    }
  }
  #tn() {
    for (; this.stateStack.length || this.inSMaskMode; ) this.restore();
    ((this.current.activeSMask = null),
      this.ctx.restore(),
      this.transparentCanvas &&
        ((this.ctx = this.compositeCtx),
        this.ctx.save(),
        this.ctx.setTransform(1, 0, 0, 1, 0, 0),
        this.ctx.drawImage(this.transparentCanvas, 0, 0),
        this.ctx.restore(),
        (this.transparentCanvas = null)));
  }
  endDrawing() {
    (this.#tn(), this.cachedCanvases.clear(), this.cachedPatterns.clear());
    for (const t of this._cachedBitmapsMap.values()) {
      for (const e of t.values())
        "undefined" != typeof HTMLCanvasElement &&
          e instanceof HTMLCanvasElement &&
          (e.width = e.height = 0);
      t.clear();
    }
    (this._cachedBitmapsMap.clear(), this.#en());
  }
  #en() {
    if (this.pageColors) {
      const t = this.filterFactory.addHCMFilter(
        this.pageColors.foreground,
        this.pageColors.background,
      );
      if ("none" !== t) {
        const e = this.ctx.filter;
        ((this.ctx.filter = t),
          this.ctx.drawImage(this.ctx.canvas, 0, 0),
          (this.ctx.filter = e));
      }
    }
  }
  _scaleImage(t, e) {
    const i = t.width ?? t.displayWidth,
      s = t.height ?? t.displayHeight;
    let n,
      r,
      a = Math.max(Math.hypot(e[0], e[1]), 1),
      o = Math.max(Math.hypot(e[2], e[3]), 1),
      l = i,
      h = s,
      c = "prescale1";
    for (; (a > 2 && l > 1) || (o > 2 && h > 1); ) {
      let e = l,
        i = h;
      (a > 2 &&
        l > 1 &&
        ((e = l >= 16384 ? Math.floor(l / 2) - 1 || 1 : Math.ceil(l / 2)),
        (a /= l / e)),
        o > 2 &&
          h > 1 &&
          ((i = h >= 16384 ? Math.floor(h / 2) - 1 || 1 : Math.ceil(h) / 2),
          (o /= h / i)),
        (n = this.cachedCanvases.getCanvas(c, e, i)),
        (r = n.context),
        r.clearRect(0, 0, e, i),
        r.drawImage(t, 0, 0, l, h, 0, 0, e, i),
        (t = n.canvas),
        (l = e),
        (h = i),
        (c = "prescale1" === c ? "prescale2" : "prescale1"));
    }
    return { img: t, paintWidth: l, paintHeight: h };
  }
  _createMaskCanvas(t, e) {
    const i = this.ctx,
      { width: s, height: n } = e,
      r = this.current.fillColor,
      a = this.current.patternFill,
      o = ht(i);
    let l, h, c, d;
    if ((e.bitmap || e.data) && e.count > 1) {
      const i = e.bitmap || e.data.buffer;
      ((h = JSON.stringify(a ? o : [o.slice(0, 4), r])),
        (l = this._cachedBitmapsMap.getOrInsertComputed(i, j)));
      const s = l.get(h);
      if (s && !a) {
        const e = Math.round(Math.min(o[0], o[2]) + o[4]),
          i = Math.round(Math.min(o[1], o[3]) + o[5]);
        return (
          this.dependencyTracker?.recordDependencies(t, Ue),
          { canvas: s, offsetX: e, offsetY: i }
        );
      }
      c = s;
    }
    c ||
      ((d = this.cachedCanvases.getCanvas("maskCanvas", s, n)),
      ai(d.context, e));
    let u = F.transform(o, [1 / s, 0, 0, -1 / n, 0, 0]);
    u = F.transform(u, [1, 0, 0, 1, 0, -n]);
    const p = ei.slice();
    F.axialAlignedBoundingBox([0, 0, s, n], u, p);
    const [g, m, f, b] = p,
      v = Math.round(f - g) || 1,
      y = Math.round(b - m) || 1,
      w = this.cachedCanvases.getCanvas("fillCanvas", v, y),
      A = w.context,
      x = g,
      S = m;
    (A.translate(-x, -S),
      A.transform(...u),
      c ||
        ((c = this._scaleImage(d.canvas, ct(A))),
        (c = c.img),
        l && a && l.set(h, c)),
      (A.imageSmoothingEnabled = hi(ht(A), e.interpolate)),
      si(A, c, 0, 0, c.width, c.height, 0, 0, s, n),
      (A.globalCompositeOperation = "source-in"));
    const E = F.transform(ct(A), [1, 0, 0, 1, -x, -S]);
    return (
      (A.fillStyle = a ? r.getPattern(i, this, E, ze, t) : r),
      A.fillRect(0, 0, s, n),
      l && !a && (this.cachedCanvases.delete("fillCanvas"), l.set(h, w.canvas)),
      this.dependencyTracker?.recordDependencies(t, Ue),
      { canvas: w.canvas, offsetX: Math.round(x), offsetY: Math.round(S) }
    );
  }
  setLineWidth(t, e) {
    (this.dependencyTracker?.recordSimpleData("lineWidth", t),
      e !== this.current.lineWidth && (this._cachedScaleForStroking[0] = -1),
      (this.current.lineWidth = e),
      (this.ctx.lineWidth = e));
  }
  setLineCap(t, e) {
    (this.dependencyTracker?.recordSimpleData("lineCap", t),
      (this.ctx.lineCap = ci[e]));
  }
  setLineJoin(t, e) {
    (this.dependencyTracker?.recordSimpleData("lineJoin", t),
      (this.ctx.lineJoin = di[e]));
  }
  setMiterLimit(t, e) {
    (this.dependencyTracker?.recordSimpleData("miterLimit", t),
      (this.ctx.miterLimit = e));
  }
  setDash(t, e, i) {
    this.dependencyTracker?.recordSimpleData("dash", t);
    const s = this.ctx;
    void 0 !== s.setLineDash && (s.setLineDash(e), (s.lineDashOffset = i));
  }
  setRenderingIntent(t, e) {}
  setFlatness(t, e) {}
  setGState(t, e) {
    for (const [i, s] of e)
      switch (i) {
        case "LW":
          this.setLineWidth(t, s);
          break;
        case "LC":
          this.setLineCap(t, s);
          break;
        case "LJ":
          this.setLineJoin(t, s);
          break;
        case "ML":
          this.setMiterLimit(t, s);
          break;
        case "D":
          this.setDash(t, s[0], s[1]);
          break;
        case "RI":
          this.setRenderingIntent(t, s);
          break;
        case "FL":
          this.setFlatness(t, s);
          break;
        case "Font":
          this.setFont(t, s[0], s[1]);
          break;
        case "CA":
          (this.dependencyTracker?.recordSimpleData("strokeAlpha", t),
            (this.current.strokeAlpha = s));
          break;
        case "ca":
          (this.dependencyTracker?.recordSimpleData("fillAlpha", t),
            (this.ctx.globalAlpha = this.current.fillAlpha = s));
          break;
        case "BM":
          (this.dependencyTracker?.recordSimpleData(
            "globalCompositeOperation",
            t,
          ),
            (this.ctx.globalCompositeOperation = s));
          break;
        case "SMask":
          (this.dependencyTracker?.recordSimpleData("SMask", t),
            (this.current.activeSMask = s ? this.tempSMask : null),
            (this.tempSMask = null),
            this.checkSMaskState());
          break;
        case "TR":
          (this.dependencyTracker?.recordSimpleData("filter", t),
            (this.ctx.filter = this.current.transferMaps =
              this.filterFactory.addFilter(s)));
      }
  }
  get inSMaskMode() {
    return !!this.suspendedCtx;
  }
  checkSMaskState() {
    const t = this.inSMaskMode;
    this.current.activeSMask && !t
      ? this.beginSMaskMode()
      : !this.current.activeSMask && t && this.endSMaskMode();
  }
  beginSMaskMode(t) {
    if (this.inSMaskMode)
      throw new Error("beginSMaskMode called while already in smask mode");
    const e = this.ctx.canvas.width,
      i = this.ctx.canvas.height,
      s = "smaskGroupAt" + this.groupLevel,
      n = this.cachedCanvases.getCanvas(s, e, i);
    this.suspendedCtx = this.ctx;
    const r = (this.ctx = n.context);
    (r.setTransform(this.suspendedCtx.getTransform()),
      oi(this.suspendedCtx, r),
      (function (t, e) {
        if (t._removeMirroring)
          throw new Error("Context is already forwarding operations.");
        ((t.__originalSave = t.save),
          (t.__originalRestore = t.restore),
          (t.__originalRotate = t.rotate),
          (t.__originalScale = t.scale),
          (t.__originalTranslate = t.translate),
          (t.__originalTransform = t.transform),
          (t.__originalSetTransform = t.setTransform),
          (t.__originalResetTransform = t.resetTransform),
          (t.__originalClip = t.clip),
          (t.__originalMoveTo = t.moveTo),
          (t.__originalLineTo = t.lineTo),
          (t.__originalBezierCurveTo = t.bezierCurveTo),
          (t.__originalRect = t.rect),
          (t.__originalClosePath = t.closePath),
          (t.__originalBeginPath = t.beginPath),
          (t._removeMirroring = () => {
            ((t.save = t.__originalSave),
              (t.restore = t.__originalRestore),
              (t.rotate = t.__originalRotate),
              (t.scale = t.__originalScale),
              (t.translate = t.__originalTranslate),
              (t.transform = t.__originalTransform),
              (t.setTransform = t.__originalSetTransform),
              (t.resetTransform = t.__originalResetTransform),
              (t.clip = t.__originalClip),
              (t.moveTo = t.__originalMoveTo),
              (t.lineTo = t.__originalLineTo),
              (t.bezierCurveTo = t.__originalBezierCurveTo),
              (t.rect = t.__originalRect),
              (t.closePath = t.__originalClosePath),
              (t.beginPath = t.__originalBeginPath),
              delete t._removeMirroring);
          }),
          (t.save = function () {
            (e.save(), this.__originalSave());
          }),
          (t.restore = function () {
            (e.restore(), this.__originalRestore());
          }),
          (t.translate = function (t, i) {
            (e.translate(t, i), this.__originalTranslate(t, i));
          }),
          (t.scale = function (t, i) {
            (e.scale(t, i), this.__originalScale(t, i));
          }),
          (t.transform = function (t, i, s, n, r, a) {
            (e.transform(t, i, s, n, r, a),
              this.__originalTransform(t, i, s, n, r, a));
          }),
          (t.setTransform = function (t, i, s, n, r, a) {
            (e.setTransform(t, i, s, n, r, a),
              this.__originalSetTransform(t, i, s, n, r, a));
          }),
          (t.resetTransform = function () {
            (e.resetTransform(), this.__originalResetTransform());
          }),
          (t.rotate = function (t) {
            (e.rotate(t), this.__originalRotate(t));
          }),
          (t.clip = function (t) {
            (e.clip(t), this.__originalClip(t));
          }),
          (t.moveTo = function (t, i) {
            (e.moveTo(t, i), this.__originalMoveTo(t, i));
          }),
          (t.lineTo = function (t, i) {
            (e.lineTo(t, i), this.__originalLineTo(t, i));
          }),
          (t.bezierCurveTo = function (t, i, s, n, r, a) {
            (e.bezierCurveTo(t, i, s, n, r, a),
              this.__originalBezierCurveTo(t, i, s, n, r, a));
          }),
          (t.rect = function (t, i, s, n) {
            (e.rect(t, i, s, n), this.__originalRect(t, i, s, n));
          }),
          (t.closePath = function () {
            (e.closePath(), this.__originalClosePath());
          }),
          (t.beginPath = function () {
            (e.beginPath(), this.__originalBeginPath());
          }));
      })(r, this.suspendedCtx),
      this.setGState(t, [["BM", "source-over"]]));
  }
  endSMaskMode() {
    if (!this.inSMaskMode)
      throw new Error("endSMaskMode called while not in smask mode");
    (this.ctx._removeMirroring(),
      oi(this.ctx, this.suspendedCtx),
      (this.ctx = this.suspendedCtx),
      (this.suspendedCtx = null));
  }
  compose(t) {
    if (!this.current.activeSMask) return;
    t
      ? ((t[0] = Math.floor(t[0])),
        (t[1] = Math.floor(t[1])),
        (t[2] = Math.ceil(t[2])),
        (t[3] = Math.ceil(t[3])))
      : (t = [0, 0, this.ctx.canvas.width, this.ctx.canvas.height]);
    const e = this.current.activeSMask,
      i = this.suspendedCtx;
    (this.composeSMask(i, e, this.ctx, t),
      this.ctx.save(),
      this.ctx.setTransform(1, 0, 0, 1, 0, 0),
      this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height),
      this.ctx.restore());
  }
  composeSMask(t, e, i, s) {
    const n = s[0],
      r = s[1],
      a = s[2] - n,
      o = s[3] - r;
    0 !== a &&
      0 !== o &&
      (this.genericComposeSMask(
        e.context,
        i,
        a,
        o,
        e.subtype,
        e.backdrop,
        e.transferMap,
        n,
        r,
        e.offsetX,
        e.offsetY,
      ),
      t.save(),
      (t.globalAlpha = 1),
      (t.globalCompositeOperation = "source-over"),
      t.setTransform(1, 0, 0, 1, 0, 0),
      t.drawImage(i.canvas, 0, 0),
      t.restore());
  }
  genericComposeSMask(t, e, i, s, n, r, a, o, l, h, c) {
    let d = t.canvas,
      u = o - h,
      p = l - c;
    if (r)
      if (u < 0 || p < 0 || u + i > d.width || p + s > d.height) {
        const t = this.cachedCanvases.getCanvas("maskExtension", i, s),
          e = t.context;
        (e.drawImage(d, -u, -p),
          (e.globalCompositeOperation = "destination-atop"),
          (e.fillStyle = r),
          e.fillRect(0, 0, i, s),
          (e.globalCompositeOperation = "source-over"),
          (d = t.canvas),
          (u = p = 0));
      } else {
        (t.save(), (t.globalAlpha = 1), t.setTransform(1, 0, 0, 1, 0, 0));
        const e = new Path2D();
        (e.rect(u, p, i, s),
          t.clip(e),
          (t.globalCompositeOperation = "destination-atop"),
          (t.fillStyle = r),
          t.fillRect(u, p, i, s),
          t.restore());
      }
    (e.save(),
      (e.globalAlpha = 1),
      e.setTransform(1, 0, 0, 1, 0, 0),
      "Alpha" === n && a
        ? (e.filter = this.filterFactory.addAlphaFilter(a))
        : "Luminosity" === n &&
          (e.filter = this.filterFactory.addLuminosityFilter(a)));
    const g = new Path2D();
    (g.rect(o, l, i, s),
      e.clip(g),
      (e.globalCompositeOperation = "destination-in"),
      e.drawImage(d, u, p, i, s, o, l, i, s),
      e.restore());
  }
  save(t) {
    (this.inSMaskMode && oi(this.ctx, this.suspendedCtx), this.ctx.save());
    const e = this.current;
    (this.stateStack.push(e),
      (this.current = e.clone()),
      this.dependencyTracker?.save(t));
  }
  restore(t) {
    (this.dependencyTracker?.restore(t),
      0 !== this.stateStack.length
        ? ((this.current = this.stateStack.pop()),
          this.ctx.restore(),
          this.inSMaskMode && oi(this.suspendedCtx, this.ctx),
          this.checkSMaskState(),
          (this.pendingClip = null),
          (this._cachedScaleForStroking[0] = -1),
          (this._cachedGetSinglePixelWidth = null))
        : this.inSMaskMode && this.endSMaskMode());
  }
  transform(t, e, i, s, n, r, a) {
    (this.dependencyTracker?.recordIncrementalData("transform", t),
      this.ctx.transform(e, i, s, n, r, a),
      (this._cachedScaleForStroking[0] = -1),
      (this._cachedGetSinglePixelWidth = null));
  }
  constructPath(t, e, i, s) {
    let [n] = i;
    if (!s) return ((n ||= i[0] = new Path2D()), void this[e](t, n));
    if (null !== this.dependencyTracker) {
      const i = e === g.stroke ? this.current.lineWidth / 2 : 0;
      this.dependencyTracker
        .resetBBox(t)
        .recordBBox(t, this.ctx, s[0] - i, s[2] + i, s[1] - i, s[3] + i)
        .recordDependencies(t, ["transform"]);
    }
    (n instanceof Path2D || (n = i[0] = Et(n)),
      F.axialAlignedBoundingBox(s, ht(this.ctx), this.current.minMax),
      this[e](t, n),
      (this._pathStartIdx = t));
  }
  closePath(t) {
    this.ctx.closePath();
  }
  stroke(t, e, i = !0) {
    const s = this.ctx,
      n = this.current.strokeColor;
    if (((s.globalAlpha = this.current.strokeAlpha), this.contentVisible))
      if ("object" == typeof n && n?.getPattern) {
        const i = n.isModifyingCurrentTransform() ? s.getTransform() : null;
        if (
          (s.save(), (s.strokeStyle = n.getPattern(s, this, ct(s), He, t)), i)
        ) {
          const t = new Path2D();
          (t.addPath(e, s.getTransform().invertSelf().multiplySelf(i)),
            (e = t));
        }
        (this.rescaleAndStroke(e, !1), s.restore());
      } else this.rescaleAndStroke(e, !0);
    (this.dependencyTracker?.recordDependencies(t, Re),
      i &&
        this.consumePath(
          t,
          e,
          this.current.getClippedPathBoundingBox(He, ht(this.ctx)),
        ),
      (s.globalAlpha = this.current.fillAlpha));
  }
  closeStroke(t, e) {
    this.stroke(t, e);
  }
  fill(t, e, i = !0) {
    const s = this.ctx,
      n = this.current.fillColor;
    let r = !1;
    if (this.current.patternFill) {
      const i = n.isModifyingCurrentTransform() ? s.getTransform() : null;
      if (
        (this.dependencyTracker?.save(t),
        s.save(),
        (s.fillStyle = n.getPattern(s, this, ct(s), ze, t)),
        i)
      ) {
        const t = new Path2D();
        (t.addPath(e, s.getTransform().invertSelf().multiplySelf(i)), (e = t));
      }
      r = !0;
    }
    const a = this.current.getClippedPathBoundingBox();
    (this.contentVisible &&
      null !== a &&
      (this.pendingEOFill
        ? (s.fill(e, "evenodd"), (this.pendingEOFill = !1))
        : s.fill(e)),
      this.dependencyTracker?.recordDependencies(t, Be),
      r && (s.restore(), this.dependencyTracker?.restore(t)),
      i && this.consumePath(t, e, a));
  }
  eoFill(t, e) {
    ((this.pendingEOFill = !0), this.fill(t, e));
  }
  fillStroke(t, e) {
    (this.fill(t, e, !1), this.stroke(t, e, !1), this.consumePath(t, e));
  }
  eoFillStroke(t, e) {
    ((this.pendingEOFill = !0), this.fillStroke(t, e));
  }
  closeFillStroke(t, e) {
    this.fillStroke(t, e);
  }
  closeEOFillStroke(t, e) {
    ((this.pendingEOFill = !0), this.fillStroke(t, e));
  }
  endPath(t, e) {
    this.consumePath(t, e);
  }
  rawFillPath(t, e) {
    (this.ctx.fill(e),
      this.dependencyTracker?.recordDependencies(t, Le).recordOperation(t));
  }
  clip(t) {
    (this.dependencyTracker?.recordFutureForcedDependency("clipMode", t),
      (this.pendingClip = ui));
  }
  eoClip(t) {
    (this.dependencyTracker?.recordFutureForcedDependency("clipMode", t),
      (this.pendingClip = pi));
  }
  beginText(t) {
    ((this.current.textMatrix = null),
      (this.current.textMatrixScale = 1),
      (this.current.x = this.current.lineX = 0),
      (this.current.y = this.current.lineY = 0),
      this.dependencyTracker
        ?.recordOpenMarker(t)
        .resetIncrementalData("sameLineText")
        .resetIncrementalData("moveText", t));
  }
  endText(t) {
    const e = this.pendingTextPaths,
      i = this.ctx;
    if (this.dependencyTracker) {
      const { dependencyTracker: i } = this;
      (void 0 !== e &&
        i
          .recordFutureForcedDependency("textClip", i.getOpenMarker())
          .recordFutureForcedDependency("textClip", t),
        i.recordCloseMarker(t));
    }
    if (void 0 !== e) {
      const t = new Path2D(),
        s = i.getTransform().invertSelf();
      for (const { transform: i, x: n, y: r, fontSize: a, path: o } of e)
        o &&
          t.addPath(
            o,
            new DOMMatrix(i).preMultiplySelf(s).translate(n, r).scale(a, -a),
          );
      i.clip(t);
    }
    delete this.pendingTextPaths;
  }
  setCharSpacing(t, e) {
    (this.dependencyTracker?.recordSimpleData("charSpacing", t),
      (this.current.charSpacing = e));
  }
  setWordSpacing(t, e) {
    (this.dependencyTracker?.recordSimpleData("wordSpacing", t),
      (this.current.wordSpacing = e));
  }
  setHScale(t, e) {
    (this.dependencyTracker?.recordSimpleData("hScale", t),
      (this.current.textHScale = e / 100));
  }
  setLeading(t, e) {
    (this.dependencyTracker?.recordSimpleData("leading", t),
      (this.current.leading = -e));
  }
  setFont(t, e, i) {
    this.dependencyTracker
      ?.recordSimpleData("font", t)
      .recordSimpleDataFromNamed("fontObj", e, t);
    const s = this.commonObjs.get(e),
      r = this.current;
    if (!s) throw new Error(`Can't find font for ${e}`);
    if (
      ((r.fontMatrix = s.fontMatrix || n),
      0 === r.fontMatrix[0] || r.fontMatrix[3],
      i < 0 ? ((i = -i), (r.fontDirection = -1)) : (r.fontDirection = 1),
      (this.current.font = s),
      (this.current.fontSize = i),
      s.isType3Font)
    )
      return;
    const a = s.loadedName || "sans-serif",
      o = s.systemFontInfo?.css || `"${a}", ${s.fallbackName}`;
    let l = "normal";
    s.black ? (l = "900") : s.bold && (l = "bold");
    const h = s.italic ? "italic" : "normal";
    let c = i;
    (i < 16 ? (c = 16) : i > 100 && (c = 100),
      (this.current.fontSizeScale = i / c),
      (this.ctx.font = `${h} ${l} ${c}px ${o}`));
  }
  setTextRenderingMode(t, e) {
    (this.dependencyTracker?.recordSimpleData("textRenderingMode", t),
      (this.current.textRenderingMode = e));
  }
  setTextRise(t, e) {
    (this.dependencyTracker?.recordSimpleData("textRise", t),
      (this.current.textRise = e));
  }
  moveText(t, e, i) {
    (this.dependencyTracker
      ?.resetIncrementalData("sameLineText")
      .recordIncrementalData("moveText", t),
      (this.current.x = this.current.lineX += e),
      (this.current.y = this.current.lineY += i));
  }
  setLeadingMoveText(t, e, i) {
    (this.setLeading(t, -i), this.moveText(t, e, i));
  }
  setTextMatrix(t, e) {
    this.dependencyTracker
      ?.resetIncrementalData("sameLineText")
      .recordSimpleData("textMatrix", t);
    const { current: i } = this;
    ((i.textMatrix = e),
      (i.textMatrixScale = Math.hypot(e[0], e[1])),
      (i.x = i.lineX = 0),
      (i.y = i.lineY = 0));
  }
  nextLine(t) {
    (this.moveText(t, 0, this.current.leading),
      this.dependencyTracker?.recordIncrementalData(
        "moveText",
        this.dependencyTracker.getSimpleIndex("leading") ?? t,
      ));
  }
  #in(t, e, i) {
    const s = new Path2D();
    return (s.addPath(t, new DOMMatrix(i).invertSelf().multiplySelf(e)), s);
  }
  paintChar(t, e, i, s, n, r) {
    const a = this.ctx,
      o = this.current,
      l = o.font,
      h = o.textRenderingMode,
      c = o.fontSize / o.fontSizeScale,
      d = 3 & h,
      u = !!(4 & h),
      p = o.patternFill && !l.missingFile,
      g = o.patternStroke && !l.missingFile;
    let m;
    if (
      ((l.disableFontFace || u || p || g) &&
        !l.missingFile &&
        (m = l.getPathGenerator(this.commonObjs, e)),
      m && (l.disableFontFace || p || g))
    ) {
      let e;
      if (
        (a.save(),
        a.translate(i, s),
        a.scale(c, -c),
        this.dependencyTracker?.recordCharacterBBox(t, a, l),
        0 === d || 2 === d)
      )
        if (n) {
          ((e = a.getTransform()), a.setTransform(...n));
          const t = this.#in(m, e, n);
          a.fill(t);
        } else a.fill(m);
      if (1 === d || 2 === d)
        if (r) {
          ((e ||= a.getTransform()), a.setTransform(...r));
          const { a: t, b: i, c: s, d: n } = e,
            o = F.inverseTransform(r),
            l = F.transform([t, i, s, n, 0, 0], o);
          (F.singularValueDecompose2dScale(l, ti),
            (a.lineWidth *= Math.max(ti[0], ti[1]) / c),
            a.stroke(this.#in(m, e, r)));
        } else ((a.lineWidth /= c), a.stroke(m));
      a.restore();
    } else
      ((0 !== d && 2 !== d) ||
        (a.fillText(e, i, s),
        this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s, () =>
          a.measureText(e),
        )),
        (1 !== d && 2 !== d) ||
          (this.dependencyTracker &&
            this.dependencyTracker
              ?.recordCharacterBBox(t, a, l, c, i, s, () => a.measureText(e))
              .recordDependencies(t, Re),
          a.strokeText(e, i, s)));
    u &&
      ((this.pendingTextPaths ||= []).push({
        transform: ht(a),
        x: i,
        y: s,
        fontSize: c,
        path: m,
      }),
      this.dependencyTracker?.recordCharacterBBox(t, a, l, c, i, s));
  }
  get isFontSubpixelAAEnabled() {
    const { context: t } = this.cachedCanvases.getCanvas(
      "isFontSubpixelAAEnabled",
      10,
      10,
    );
    (t.scale(1.5, 1), t.fillText("I", 0, 10));
    const e = t.getImageData(0, 0, 10, 10).data;
    let i = !1;
    for (let s = 3; s < e.length; s += 4)
      if (e[s] > 0 && e[s] < 255) {
        i = !0;
        break;
      }
    return E(this, "isFontSubpixelAAEnabled", i);
  }
  showText(t, e) {
    this.dependencyTracker &&
      (this.dependencyTracker.recordDependencies(t, Oe).resetBBox(t),
      4 & this.current.textRenderingMode &&
        this.dependencyTracker
          .recordFutureForcedDependency("textClip", t)
          .inheritPendingDependenciesAsFutureForcedDependencies());
    const i = this.current,
      s = i.font;
    if (s.isType3Font)
      return (
        this.showType3Text(t, e),
        void this.dependencyTracker?.recordShowTextOperation(t)
      );
    const n = i.fontSize;
    if (0 === n) return void this.dependencyTracker?.recordOperation(t);
    const r = this.ctx,
      a = i.fontSizeScale,
      o = i.charSpacing,
      l = i.wordSpacing,
      h = i.fontDirection,
      c = i.textHScale * h,
      d = e.length,
      u = s.vertical,
      p = u ? 1 : -1,
      g = s.defaultVMetrics,
      m = n * i.fontMatrix[0],
      f = 0 === i.textRenderingMode && !s.disableFontFace && !i.patternFill;
    let b, v;
    (r.save(),
      i.textMatrix && r.transform(...i.textMatrix),
      r.translate(i.x, i.y + i.textRise),
      h > 0 ? r.scale(c, -1) : r.scale(c, 1));
    const y = 3 & i.textRenderingMode,
      w = 1 === y || 2 === y;
    if ((0 === y || 2 === y) && i.patternFill) {
      r.save();
      const e = i.fillColor.getPattern(r, this, ct(r), ze, t);
      ((b = ht(r)), r.restore(), (r.fillStyle = e));
    }
    if (w && i.patternStroke) {
      r.save();
      const e = i.strokeColor.getPattern(r, this, ct(r), He, t);
      ((v = ht(r)), r.restore(), (r.strokeStyle = e));
    }
    let A = i.lineWidth;
    const x = i.textMatrixScale;
    if (
      (0 === x || 0 === A ? w && (A = this.getSinglePixelWidth()) : (A /= x),
      1 !== a && (r.scale(a, a), (A /= a)),
      (r.lineWidth = A),
      s.isInvalidPDFjsFont)
    ) {
      const s = [];
      let n = 0;
      for (const t of e) (s.push(t.unicode), (n += t.width));
      const a = s.join("");
      if ((r.fillText(a, 0, 0), null !== this.dependencyTracker)) {
        const e = r.measureText(a);
        this.dependencyTracker
          .recordBBox(
            t,
            this.ctx,
            -e.actualBoundingBoxLeft,
            e.actualBoundingBoxRight,
            -e.actualBoundingBoxAscent,
            e.actualBoundingBoxDescent,
          )
          .recordShowTextOperation(t);
      }
      return ((i.x += n * m * c), r.restore(), void this.compose());
    }
    let S,
      E = 0;
    for (S = 0; S < d; ++S) {
      const i = e[S];
      if ("number" == typeof i) {
        E += (p * i * n) / 1e3;
        continue;
      }
      let c = !1;
      const d = (i.isSpace ? l : 0) + o,
        y = i.fontChar,
        w = i.accent;
      let A,
        x,
        C,
        _ = i.width;
      if (u) {
        const t = i.vmetric || g,
          e = -(i.vmetric ? t[1] : 0.5 * _) * m,
          s = t[2] * m;
        ((_ = t ? -t[0] : _), (A = e / a), (x = (E + s) / a));
      } else ((A = E / a), (x = 0));
      if (s.remeasure && _ > 0) {
        C = r.measureText(y);
        const t = ((1e3 * C.width) / n) * a;
        if (_ < t && this.isFontSubpixelAAEnabled) {
          const e = _ / t;
          ((c = !0), r.save(), r.scale(e, 1), (A /= e));
        } else _ !== t && (A += (((_ - t) / 2e3) * n) / a);
      }
      if (this.contentVisible && (i.isInFont || s.missingFile))
        if (f && !w)
          (r.fillText(y, A, x),
            this.dependencyTracker?.recordCharacterBBox(
              t,
              r,
              C ? { bbox: null } : s,
              n / a,
              A,
              x,
              () => C ?? r.measureText(y),
            ));
        else if ((this.paintChar(t, y, A, x, b, v), w)) {
          const e = A + (n * w.offset.x) / a,
            i = x - (n * w.offset.y) / a;
          this.paintChar(t, w.fontChar, e, i, b, v);
        }
      ((E += u ? _ * m - d * h : _ * m + d * h), c && r.restore());
    }
    (u ? (i.y -= E) : (i.x += E * c),
      r.restore(),
      this.compose(),
      this.dependencyTracker?.recordShowTextOperation(t));
  }
  showType3Text(t, e) {
    const i = this.ctx,
      s = this.current,
      r = s.font,
      a = s.fontSize,
      o = s.fontDirection,
      l = r.vertical ? 1 : -1,
      h = s.charSpacing,
      c = s.wordSpacing,
      d = s.textHScale * o,
      u = s.fontMatrix || n,
      p = e.length;
    let g, m, f, b;
    if (3 === s.textRenderingMode || 0 === a) return;
    ((this._cachedScaleForStroking[0] = -1),
      (this._cachedGetSinglePixelWidth = null),
      i.save(),
      s.textMatrix && i.transform(...s.textMatrix),
      i.translate(s.x, s.y + s.textRise),
      i.scale(d, o));
    const y = this.dependencyTracker;
    for (this.dependencyTracker = y ? new Ie(y, t) : null, g = 0; g < p; ++g) {
      if (((m = e[g]), "number" == typeof m)) {
        ((b = (l * m * a) / 1e3), this.ctx.translate(b, 0), (s.x += b * d));
        continue;
      }
      const t = (m.isSpace ? c : 0) + h,
        n = r.charProcOperatorList[m.operatorListId];
      n
        ? this.contentVisible &&
          (this.save(),
          i.scale(a, a),
          i.transform(...u),
          this.executeOperatorList(n),
          this.restore())
        : v(m.operatorListId);
      const o = [m.width, 0];
      (F.applyTransform(o, u),
        (f = o[0] * a + t),
        i.translate(f, 0),
        (s.x += f * d));
    }
    (i.restore(), y && (this.dependencyTracker = y));
  }
  setCharWidth(t, e, i) {}
  setCharWidthAndBounds(t, e, i, s, n, r, a) {
    const o = new Path2D();
    (o.rect(s, n, r - s, a - n),
      this.ctx.clip(o),
      this.dependencyTracker
        ?.recordBBox(t, this.ctx, s, r, n, a)
        .recordClipBox(t, this.ctx, s, r, n, a),
      this.endPath(t));
  }
  getColorN_Pattern(t, e) {
    let i;
    if ("TilingPattern" === e[0]) {
      const t = this.baseTransform || ht(this.ctx),
        s = {
          createCanvasGraphics: (t, e) =>
            new gi(
              t,
              this.commonObjs,
              this.objs,
              this.canvasFactory,
              this.filterFactory,
              {
                optionalContentConfig: this.optionalContentConfig,
                markedContentStack: this.markedContentStack,
              },
              void 0,
              void 0,
              this.dependencyTracker
                ? new Ie(this.dependencyTracker, e, !0)
                : null,
            ),
        };
      i = new Ye(e, this.ctx, s, t);
    } else i = this._getPattern(t, e[1], e[2]);
    return i;
  }
  setStrokeColorN(t, ...e) {
    (this.dependencyTracker?.recordSimpleData("strokeColor", t),
      (this.current.strokeColor = this.getColorN_Pattern(t, e)),
      (this.current.patternStroke = !0));
  }
  setFillColorN(t, ...e) {
    (this.dependencyTracker?.recordSimpleData("fillColor", t),
      (this.current.fillColor = this.getColorN_Pattern(t, e)),
      (this.current.patternFill = !0));
  }
  setStrokeRGBColor(t, e) {
    (this.dependencyTracker?.recordSimpleData("strokeColor", t),
      (this.ctx.strokeStyle = this.current.strokeColor = e),
      (this.current.patternStroke = !1));
  }
  setStrokeTransparent(t) {
    (this.dependencyTracker?.recordSimpleData("strokeColor", t),
      (this.ctx.strokeStyle = this.current.strokeColor = "transparent"),
      (this.current.patternStroke = !1));
  }
  setFillRGBColor(t, e) {
    (this.dependencyTracker?.recordSimpleData("fillColor", t),
      (this.ctx.fillStyle = this.current.fillColor = e),
      (this.current.patternFill = !1));
  }
  setFillTransparent(t) {
    (this.dependencyTracker?.recordSimpleData("fillColor", t),
      (this.ctx.fillStyle = this.current.fillColor = "transparent"),
      (this.current.patternFill = !1));
  }
  _getPattern(t, e, i = null) {
    let s;
    return (
      this.cachedPatterns.has(e)
        ? (s = this.cachedPatterns.get(e))
        : ((s = (function (t) {
            switch (t[0]) {
              case "RadialAxial":
                return new We(t);
              case "Mesh":
                return new qe(t);
              case "Dummy":
                return new Ke();
            }
            throw new Error(`Unknown IR type: ${t[0]}`);
          })(this.getObject(t, e))),
          this.cachedPatterns.set(e, s)),
      i && (s.matrix = i),
      s
    );
  }
  shadingFill(t, e) {
    if (!this.contentVisible) return;
    const i = this.ctx;
    this.save(t);
    const s = this._getPattern(t, e);
    i.fillStyle = s.getPattern(i, this, ct(i), je, t);
    const n = ct(i);
    if (n) {
      const { width: t, height: e } = i.canvas,
        s = ei.slice();
      F.axialAlignedBoundingBox([0, 0, t, e], n, s);
      const [r, a, o, l] = s;
      this.ctx.fillRect(r, a, o - r, l - a);
    } else this.ctx.fillRect(-1e10, -1e10, 2e10, 2e10);
    (this.dependencyTracker
      ?.resetBBox(t)
      .recordFullPageBBox(t)
      .recordDependencies(t, Ne)
      .recordDependencies(t, Be)
      .recordOperation(t),
      this.compose(this.current.getClippedPathBoundingBox()),
      this.restore(t));
  }
  beginInlineImage() {
    y("Should not call beginInlineImage");
  }
  beginImageData() {
    y("Should not call beginImageData");
  }
  paintFormXObjectBegin(t, e, i) {
    if (
      this.contentVisible &&
      (this.save(t),
      this.baseTransformStack.push(this.baseTransform),
      e && this.transform(t, ...e),
      (this.baseTransform = ht(this.ctx)),
      i)
    ) {
      F.axialAlignedBoundingBox(i, this.baseTransform, this.current.minMax);
      const [e, s, n, r] = i,
        a = new Path2D();
      (a.rect(e, s, n - e, r - s),
        this.ctx.clip(a),
        this.dependencyTracker?.recordClipBox(t, this.ctx, e, n, s, r),
        this.endPath(t));
    }
  }
  paintFormXObjectEnd(t) {
    this.contentVisible &&
      (this.restore(t), (this.baseTransform = this.baseTransformStack.pop()));
  }
  beginGroup(t, e) {
    if (!this.contentVisible) return;
    (this.save(t),
      this.inSMaskMode &&
        (this.endSMaskMode(), (this.current.activeSMask = null)));
    const i = this.ctx;
    (e.isolated, e.knockout);
    const s = ht(i);
    if ((e.matrix && i.transform(...e.matrix), !e.bbox))
      throw new Error("Bounding box is required.");
    let n = ei.slice();
    F.axialAlignedBoundingBox(e.bbox, ht(i), n);
    const r = [0, 0, i.canvas.width, i.canvas.height];
    n = F.intersect(n, r) || [0, 0, 0, 0];
    const a = Math.floor(n[0]),
      o = Math.floor(n[1]),
      l = Math.max(Math.ceil(n[2]) - a, 1),
      h = Math.max(Math.ceil(n[3]) - o, 1);
    this.current.startNewPathAndClipBox([0, 0, l, h]);
    let c = "groupAt" + this.groupLevel;
    e.smask && (c += "_smask_" + (this.smaskCounter++ % 2));
    const d = this.cachedCanvases.getCanvas(c, l, h),
      u = d.context;
    (u.translate(-a, -o), u.transform(...s));
    let p = new Path2D();
    const [g, m, f, b] = e.bbox;
    if ((p.rect(g, m, f - g, b - m), e.matrix)) {
      const t = new Path2D();
      (t.addPath(p, new DOMMatrix(e.matrix)), (p = t));
    }
    (u.clip(p),
      e.smask &&
        this.smaskStack.push({
          canvas: d.canvas,
          context: u,
          offsetX: a,
          offsetY: o,
          subtype: e.smask.subtype,
          backdrop: e.smask.backdrop,
          transferMap: e.smask.transferMap || null,
          startTransformInverse: null,
        }),
      (e.smask && !this.dependencyTracker) ||
        (i.setTransform(1, 0, 0, 1, 0, 0), i.translate(a, o), i.save()),
      oi(i, u),
      (this.ctx = u),
      this.dependencyTracker
        ?.inheritSimpleDataAsFutureForcedDependencies([
          "fillAlpha",
          "strokeAlpha",
          "globalCompositeOperation",
        ])
        .pushBaseTransform(i),
      this.setGState(t, [
        ["BM", "source-over"],
        ["ca", 1],
        ["CA", 1],
        ["TR", null],
      ]),
      this.groupStack.push(i),
      this.groupLevel++);
  }
  endGroup(t, e) {
    if (!this.contentVisible) return;
    this.groupLevel--;
    const i = this.ctx,
      s = this.groupStack.pop();
    if (
      ((this.ctx = s),
      (this.ctx.imageSmoothingEnabled = !1),
      this.dependencyTracker?.popBaseTransform(),
      e.smask)
    )
      ((this.tempSMask = this.smaskStack.pop()),
        this.restore(t),
        this.dependencyTracker && this.ctx.restore());
    else {
      this.ctx.restore();
      const e = ht(this.ctx);
      (this.restore(t), this.ctx.save(), this.ctx.setTransform(...e));
      const s = ei.slice();
      (F.axialAlignedBoundingBox([0, 0, i.canvas.width, i.canvas.height], e, s),
        this.ctx.drawImage(i.canvas, 0, 0),
        this.ctx.restore(),
        this.compose(s));
    }
  }
  beginAnnotation(t, e, i, s, n, r) {
    if (
      (this.#tn(),
      li(this.ctx),
      this.ctx.save(),
      this.save(t),
      this.baseTransform && this.ctx.setTransform(...this.baseTransform),
      i)
    ) {
      const n = i[2] - i[0],
        a = i[3] - i[1];
      if (r && this.annotationCanvasMap) {
        (((s = s.slice())[4] -= i[0]),
          (s[5] -= i[1]),
          ((i = i.slice())[0] = i[1] = 0),
          (i[2] = n),
          (i[3] = a),
          F.singularValueDecompose2dScale(ht(this.ctx), ti));
        const { viewportScale: t } = this,
          r = Math.ceil(n * this.outputScaleX * t),
          o = Math.ceil(a * this.outputScaleY * t);
        this.annotationCanvas = this.canvasFactory.create(r, o);
        const { canvas: l, context: h } = this.annotationCanvas;
        (this.annotationCanvasMap.set(e, l),
          (this.annotationCanvas.savedCtx = this.ctx),
          (this.ctx = h),
          this.ctx.save(),
          this.ctx.setTransform(ti[0], 0, 0, -ti[1], 0, a * ti[1]),
          li(this.ctx));
      } else {
        (li(this.ctx), this.endPath(t));
        const e = new Path2D();
        (e.rect(i[0], i[1], n, a), this.ctx.clip(e));
      }
    }
    ((this.current = new ni(this.ctx.canvas.width, this.ctx.canvas.height)),
      this.transform(t, ...s),
      this.transform(t, ...n));
  }
  endAnnotation(t) {
    this.annotationCanvas &&
      (this.ctx.restore(),
      this.#en(),
      (this.ctx = this.annotationCanvas.savedCtx),
      delete this.annotationCanvas.savedCtx,
      delete this.annotationCanvas);
  }
  paintImageMaskXObject(t, e) {
    if (!this.contentVisible) return;
    const i = e.count;
    (e = this.getObject(t, e.data, e)).count = i;
    const s = this.ctx,
      n = this._createMaskCanvas(t, e),
      r = n.canvas;
    (s.save(),
      s.setTransform(1, 0, 0, 1, 0, 0),
      s.drawImage(r, n.offsetX, n.offsetY),
      this.dependencyTracker
        ?.resetBBox(t)
        .recordBBox(
          t,
          this.ctx,
          n.offsetX,
          n.offsetX + r.width,
          n.offsetY,
          n.offsetY + r.height,
        )
        .recordOperation(t),
      s.restore(),
      this.compose());
  }
  paintImageMaskXObjectRepeat(t, e, i, s = 0, n = 0, r, a) {
    if (!this.contentVisible) return;
    e = this.getObject(t, e.data, e);
    const o = this.ctx;
    o.save();
    const l = ht(o);
    o.transform(i, s, n, r, 0, 0);
    const h = this._createMaskCanvas(t, e);
    (o.setTransform(1, 0, 0, 1, h.offsetX - l[4], h.offsetY - l[5]),
      this.dependencyTracker?.resetBBox(t));
    for (let c = 0, d = a.length; c < d; c += 2) {
      const e = F.transform(l, [i, s, n, r, a[c], a[c + 1]]);
      (o.drawImage(h.canvas, e[4], e[5]),
        this.dependencyTracker?.recordBBox(
          t,
          this.ctx,
          e[4],
          e[4] + h.canvas.width,
          e[5],
          e[5] + h.canvas.height,
        ));
    }
    (o.restore(), this.compose(), this.dependencyTracker?.recordOperation(t));
  }
  paintImageMaskXObjectGroup(t, e) {
    if (!this.contentVisible) return;
    const i = this.ctx,
      s = this.current.fillColor,
      n = this.current.patternFill;
    this.dependencyTracker?.resetBBox(t).recordDependencies(t, Ue);
    for (const r of e) {
      const { data: e, width: a, height: o, transform: l } = r,
        h = this.cachedCanvases.getCanvas("maskCanvas", a, o),
        c = h.context;
      (c.save(),
        ai(c, this.getObject(t, e, r)),
        (c.globalCompositeOperation = "source-in"),
        (c.fillStyle = n ? s.getPattern(c, this, ct(i), ze, t) : s),
        c.fillRect(0, 0, a, o),
        c.restore(),
        i.save(),
        i.transform(...l),
        i.scale(1, -1),
        si(i, h.canvas, 0, 0, a, o, 0, -1, 1, 1),
        this.dependencyTracker?.recordBBox(t, i, 0, a, 0, o),
        i.restore());
    }
    (this.compose(), this.dependencyTracker?.recordOperation(t));
  }
  paintImageXObject(t, e) {
    if (!this.contentVisible) return;
    const i = this.getObject(t, e);
    i && this.paintInlineImageXObject(t, i);
  }
  paintImageXObjectRepeat(t, e, i, s, n) {
    if (!this.contentVisible) return;
    const r = this.getObject(t, e);
    if (!r) return;
    const a = r.width,
      o = r.height,
      l = [];
    for (let h = 0, c = n.length; h < c; h += 2)
      l.push({
        transform: [i, 0, 0, s, n[h], n[h + 1]],
        x: 0,
        y: 0,
        w: a,
        h: o,
      });
    this.paintInlineImageXObjectGroup(t, r, l);
  }
  applyTransferMapsToCanvas(t) {
    return (
      "none" !== this.current.transferMaps &&
        ((t.filter = this.current.transferMaps),
        t.drawImage(t.canvas, 0, 0),
        (t.filter = "none")),
      t.canvas
    );
  }
  applyTransferMapsToBitmap(t) {
    if ("none" === this.current.transferMaps) return t.bitmap;
    const { bitmap: e, width: i, height: s } = t,
      n = this.cachedCanvases.getCanvas("inlineImage", i, s),
      r = n.context;
    return (
      (r.filter = this.current.transferMaps),
      r.drawImage(e, 0, 0),
      (r.filter = "none"),
      n.canvas
    );
  }
  paintInlineImageXObject(t, e) {
    if (!this.contentVisible) return;
    const i = e.width,
      s = e.height,
      n = this.ctx;
    this.save(t);
    const { filter: r } = n;
    let a;
    if (
      ("none" !== r && "" !== r && (n.filter = "none"),
      n.scale(1 / i, -1 / s),
      e.bitmap)
    )
      a = this.applyTransferMapsToBitmap(e);
    else if (
      ("function" == typeof HTMLElement && e instanceof HTMLElement) ||
      !e.data
    )
      a = e;
    else {
      const t = this.cachedCanvases.getCanvas("inlineImage", i, s).context;
      (ri(t, e), (a = this.applyTransferMapsToCanvas(t)));
    }
    const o = this._scaleImage(a, ct(n));
    ((n.imageSmoothingEnabled = hi(ht(n), e.interpolate)),
      this.dependencyTracker
        ?.resetBBox(t)
        .recordBBox(t, n, 0, i, -s, 0)
        .recordDependencies(t, Fe)
        .recordOperation(t),
      si(n, o.img, 0, 0, o.paintWidth, o.paintHeight, 0, -s, i, s),
      this.compose(),
      this.restore(t));
  }
  paintInlineImageXObjectGroup(t, e, i) {
    if (!this.contentVisible) return;
    const s = this.ctx;
    let n;
    if (e.bitmap) n = e.bitmap;
    else {
      const t = e.width,
        i = e.height,
        s = this.cachedCanvases.getCanvas("inlineImage", t, i).context;
      (ri(s, e), (n = this.applyTransferMapsToCanvas(s)));
    }
    this.dependencyTracker?.resetBBox(t);
    for (const r of i)
      (s.save(),
        s.transform(...r.transform),
        s.scale(1, -1),
        si(s, n, r.x, r.y, r.w, r.h, 0, -1, 1, 1),
        this.dependencyTracker?.recordBBox(t, s, 0, 1, -1, 0),
        s.restore());
    (this.dependencyTracker?.recordOperation(t), this.compose());
  }
  paintSolidColorImageMask(t) {
    this.contentVisible &&
      (this.dependencyTracker
        ?.resetBBox(t)
        .recordBBox(t, this.ctx, 0, 1, 0, 1)
        .recordDependencies(t, Be)
        .recordOperation(t),
      this.ctx.fillRect(0, 0, 1, 1),
      this.compose());
  }
  markPoint(t, e) {}
  markPointProps(t, e, i) {}
  beginMarkedContent(t, e) {
    (this.dependencyTracker?.beginMarkedContent(t),
      this.markedContentStack.push({ visible: !0 }));
  }
  beginMarkedContentProps(t, e, i) {
    (this.dependencyTracker?.beginMarkedContent(t),
      "OC" === e
        ? this.markedContentStack.push({
            visible: this.optionalContentConfig.isVisible(i),
          })
        : this.markedContentStack.push({ visible: !0 }),
      (this.contentVisible = this.isContentVisible()));
  }
  endMarkedContent(t) {
    (this.dependencyTracker?.endMarkedContent(t),
      this.markedContentStack.pop(),
      (this.contentVisible = this.isContentVisible()));
  }
  beginCompat(t) {}
  endCompat(t) {}
  consumePath(t, e, i) {
    const s = this.current.isEmptyClip();
    (this.pendingClip && this.current.updateClipFromPath(),
      this.pendingClip || this.compose(i));
    const n = this.ctx;
    (this.pendingClip
      ? (s || (this.pendingClip === pi ? n.clip(e, "evenodd") : n.clip(e)),
        (this.pendingClip = null),
        this.dependencyTracker
          ?.bboxToClipBoxDropOperation(t)
          .recordFutureForcedDependency("clipPath", t))
      : this.dependencyTracker?.recordOperation(t),
      this.current.startNewPathAndClipBox(this.current.clipBox));
  }
  getSinglePixelWidth() {
    if (!this._cachedGetSinglePixelWidth) {
      const t = ht(this.ctx);
      if (0 === t[1] && 0 === t[2])
        this._cachedGetSinglePixelWidth =
          1 / Math.min(Math.abs(t[0]), Math.abs(t[3]));
      else {
        const e = Math.abs(t[0] * t[3] - t[2] * t[1]),
          i = Math.hypot(t[0], t[2]),
          s = Math.hypot(t[1], t[3]);
        this._cachedGetSinglePixelWidth = Math.max(i, s) / e;
      }
    }
    return this._cachedGetSinglePixelWidth;
  }
  getScaleForStroking() {
    if (-1 === this._cachedScaleForStroking[0]) {
      const { lineWidth: t } = this.current,
        { a: e, b: i, c: s, d: n } = this.ctx.getTransform();
      let r, a;
      if (0 === i && 0 === s) {
        const i = Math.abs(e),
          s = Math.abs(n);
        if (i === s)
          if (0 === t) r = a = 1 / i;
          else {
            const e = i * t;
            r = a = e < 1 ? 1 / e : 1;
          }
        else if (0 === t) ((r = 1 / i), (a = 1 / s));
        else {
          const e = i * t,
            n = s * t;
          ((r = e < 1 ? 1 / e : 1), (a = n < 1 ? 1 / n : 1));
        }
      } else {
        const o = Math.abs(e * n - i * s),
          l = Math.hypot(e, i),
          h = Math.hypot(s, n);
        if (0 === t) ((r = h / o), (a = l / o));
        else {
          const e = t * o;
          ((r = h > e ? h / e : 1), (a = l > e ? l / e : 1));
        }
      }
      ((this._cachedScaleForStroking[0] = r),
        (this._cachedScaleForStroking[1] = a));
    }
    return this._cachedScaleForStroking;
  }
  rescaleAndStroke(t, e) {
    const {
        ctx: i,
        current: { lineWidth: s },
      } = this,
      [n, r] = this.getScaleForStroking();
    if (n === r) return ((i.lineWidth = (s || 1) * n), void i.stroke(t));
    const a = i.getLineDash();
    (e && i.save(), i.scale(n, r), (Ze.a = 1 / n), (Ze.d = 1 / r));
    const o = new Path2D();
    if ((o.addPath(t, Ze), a.length > 0)) {
      const t = Math.max(n, r);
      (i.setLineDash(a.map((e) => e / t)), (i.lineDashOffset /= t));
    }
    ((i.lineWidth = s || 1), i.stroke(o), e && i.restore());
  }
  isContentVisible() {
    for (let t = this.markedContentStack.length - 1; t >= 0; t--)
      if (!this.markedContentStack[t].visible) return !1;
    return !0;
  }
}
for (const vn in g)
  void 0 !== gi.prototype[vn] && (gi.prototype[g[vn]] = gi.prototype[vn]);
class mi {
  static #sn = null;
  static #nn = "";
  static get workerPort() {
    return this.#sn;
  }
  static set workerPort(t) {
    if (!("undefined" != typeof Worker && t instanceof Worker) && null !== t)
      throw new Error("Invalid `workerPort` type.");
    this.#sn = t;
  }
  static get workerSrc() {
    return this.#nn;
  }
  static set workerSrc(t) {
    if ("string" != typeof t) throw new Error("Invalid `workerSrc` type.");
    this.#nn = t;
  }
}
class fi {
  #rn;
  #an;
  constructor({ parsedData: t, rawData: e }) {
    ((this.#rn = t), (this.#an = e));
  }
  getRaw() {
    return this.#an;
  }
  get(t) {
    return this.#rn.get(t) ?? null;
  }
  [Symbol.iterator]() {
    return this.#rn.entries();
  }
}
const bi = Symbol("INTERNAL");
class vi {
  #on = !1;
  #ln = !1;
  #hn = !1;
  #cn = !0;
  constructor(t, { name: e, intent: i, usage: s, rbGroups: n }) {
    ((this.#on = !!(2 & t)),
      (this.#ln = !!(4 & t)),
      (this.name = e),
      (this.intent = i),
      (this.usage = s),
      (this.rbGroups = n));
  }
  get visible() {
    if (this.#hn) return this.#cn;
    if (!this.#cn) return !1;
    const { print: t, view: e } = this.usage;
    return this.#on
      ? "OFF" !== e?.viewState
      : !this.#ln || "OFF" !== t?.printState;
  }
  _setVisible(t, e, i = !1) {
    (t !== bi && y("Internal method `_setVisible` called."),
      (this.#hn = i),
      (this.#cn = e));
  }
}
class yi {
  #dn = null;
  #un = new Map();
  #pn = null;
  #gn = null;
  constructor(t, e = 2) {
    if (
      ((this.renderingIntent = e),
      (this.name = null),
      (this.creator = null),
      null !== t)
    ) {
      ((this.name = t.name), (this.creator = t.creator), (this.#gn = t.order));
      for (const i of t.groups) this.#un.set(i.id, new vi(e, i));
      if ("OFF" === t.baseState)
        for (const t of this.#un.values()) t._setVisible(bi, !1);
      for (const e of t.on) this.#un.get(e)._setVisible(bi, !0);
      for (const e of t.off) this.#un.get(e)._setVisible(bi, !1);
      this.#pn = this.getHash();
    }
  }
  #mn(t) {
    const e = t.length;
    if (e < 2) return !0;
    const i = t[0];
    for (let s = 1; s < e; s++) {
      const e = t[s];
      let n;
      if (Array.isArray(e)) n = this.#mn(e);
      else {
        if (!this.#un.has(e)) return (v(), !0);
        n = this.#un.get(e).visible;
      }
      switch (i) {
        case "And":
          if (!n) return !1;
          break;
        case "Or":
          if (n) return !0;
          break;
        case "Not":
          return !n;
        default:
          return !0;
      }
    }
    return "And" === i;
  }
  isVisible(t) {
    if (0 === this.#un.size) return !0;
    if (!t) return !0;
    if ("OCG" === t.type)
      return this.#un.has(t.id) ? this.#un.get(t.id).visible : (t.id, !0);
    if ("OCMD" === t.type) {
      if (t.expression) return this.#mn(t.expression);
      if (!t.policy || "AnyOn" === t.policy) {
        for (const e of t.ids) {
          if (!this.#un.has(e)) return (v(), !0);
          if (this.#un.get(e).visible) return !0;
        }
        return !1;
      }
      if ("AllOn" === t.policy) {
        for (const e of t.ids) {
          if (!this.#un.has(e)) return (v(), !0);
          if (!this.#un.get(e).visible) return !1;
        }
        return !0;
      }
      if ("AnyOff" === t.policy) {
        for (const e of t.ids) {
          if (!this.#un.has(e)) return (v(), !0);
          if (!this.#un.get(e).visible) return !0;
        }
        return !1;
      }
      if ("AllOff" === t.policy) {
        for (const e of t.ids) {
          if (!this.#un.has(e)) return (v(), !0);
          if (this.#un.get(e).visible) return !1;
        }
        return !0;
      }
      return (t.policy, !0);
    }
    return (t.type, !0);
  }
  setVisibility(t, e = !0, i = !0) {
    const s = this.#un.get(t);
    if (s) {
      if (i && e && s.rbGroups.length)
        for (const e of s.rbGroups)
          for (const i of e)
            i !== t && this.#un.get(i)?._setVisible(bi, !1, !0);
      (s._setVisible(bi, !!e, !0), (this.#dn = null));
    }
  }
  setOCGState({ state: t, preserveRB: e }) {
    let i;
    for (const s of t) {
      switch (s) {
        case "ON":
        case "OFF":
        case "Toggle":
          i = s;
          continue;
      }
      const t = this.#un.get(s);
      if (t)
        switch (i) {
          case "ON":
            this.setVisibility(s, !0, e);
            break;
          case "OFF":
            this.setVisibility(s, !1, e);
            break;
          case "Toggle":
            this.setVisibility(s, !t.visible, e);
        }
    }
    this.#dn = null;
  }
  get hasInitialVisibility() {
    return null === this.#pn || this.getHash() === this.#pn;
  }
  getOrder() {
    return this.#un.size
      ? this.#gn
        ? this.#gn.slice()
        : [...this.#un.keys()]
      : null;
  }
  getGroup(t) {
    return this.#un.get(t) || null;
  }
  getHash() {
    if (null !== this.#dn) return this.#dn;
    const t = new Vt();
    for (const [e, i] of this.#un) t.update(`${e}:${i.visible}`);
    return (this.#dn = t.hexdigest());
  }
  [Symbol.iterator]() {
    return this.#un.entries();
  }
}
i(116);
class wi {
  #fn = null;
  #bn = null;
  _fullReader = null;
  _rangeReaders = new Set();
  _source = null;
  constructor(t, e, i) {
    ((this._source = t), (this.#fn = e), (this.#bn = i));
  }
  get _progressiveDataLength() {
    return this._fullReader?._loaded ?? 0;
  }
  getFullReader() {
    return (
      w(
        !this._fullReader,
        "BasePDFStream.getFullReader can only be called once.",
      ),
      (this._fullReader = new this.#fn(this))
    );
  }
  getRangeReader(t, e) {
    if (e <= this._progressiveDataLength) return null;
    const i = new this.#bn(this, t, e);
    return (this._rangeReaders.add(i), i);
  }
  cancelAllRequests(t) {
    this._fullReader?.cancel(t);
    for (const e of new Set(this._rangeReaders)) e.cancel(t);
  }
}
class Ai {
  onProgress = null;
  _contentLength = 0;
  _filename = null;
  _headersCapability = Promise.withResolvers();
  _isRangeSupported = !1;
  _isStreamingSupported = !1;
  _loaded = 0;
  _stream = null;
  constructor(t) {
    this._stream = t;
  }
  _callOnProgress() {
    this.onProgress?.({ loaded: this._loaded, total: this._contentLength });
  }
  get headersReady() {
    return this._headersCapability.promise;
  }
  get filename() {
    return this._filename;
  }
  get contentLength() {
    return this._contentLength;
  }
  get isRangeSupported() {
    return this._isRangeSupported;
  }
  get isStreamingSupported() {
    return this._isStreamingSupported;
  }
  async read() {
    y("Abstract method `read` called");
  }
  cancel(t) {
    y("Abstract method `cancel` called");
  }
}
class xi {
  _stream = null;
  constructor(t, e, i) {
    this._stream = t;
  }
  async read() {
    y("Abstract method `read` called");
  }
  cancel(t) {
    y("Abstract method `cancel` called");
  }
}
function Si(t) {
  return t instanceof Uint8Array && t.byteLength === t.buffer.byteLength
    ? t.buffer
    : new Uint8Array(t).buffer;
}
function Ei() {
  for (const t of this._requests) t.resolve({ value: void 0, done: !0 });
  this._requests.length = 0;
}
class Ci extends wi {
  _progressiveDone = !1;
  _queuedChunks = [];
  constructor(t) {
    super(t, _i, Ti);
    const { pdfDataRangeTransport: e } = t,
      { initialData: i, progressiveDone: s } = e;
    if (i?.length > 0) {
      const t = Si(i);
      this._queuedChunks.push(t);
    }
    ((this._progressiveDone = s),
      e.addRangeListener((t, e) => {
        this.#vn(t, e);
      }),
      e.addProgressiveReadListener((t) => {
        this.#vn(void 0, t);
      }),
      e.addProgressiveDoneListener(() => {
        (this._fullReader?.progressiveDone(), (this._progressiveDone = !0));
      }),
      e.transportReady());
  }
  #vn(t, e) {
    const i = Si(e);
    if (void 0 === t)
      this._fullReader
        ? this._fullReader._enqueue(i)
        : this._queuedChunks.push(i);
    else {
      const e = this._rangeReaders.keys().find((e) => e._begin === t);
      (w(
        e,
        "#onReceiveData - no `PDFDataTransportStreamRangeReader` instance found.",
      ),
        e._enqueue(i));
    }
  }
  getFullReader() {
    const t = super.getFullReader();
    return ((this._queuedChunks = null), t);
  }
  getRangeReader(t, e) {
    const i = super.getRangeReader(t, e);
    return (
      i &&
        ((i.onDone = () => this._rangeReaders.delete(i)),
        this._source.pdfDataRangeTransport.requestDataRange(t, e)),
      i
    );
  }
  cancelAllRequests(t) {
    (super.cancelAllRequests(t), this._source.pdfDataRangeTransport.abort());
  }
}
class _i extends Ai {
  #yn = Ei.bind(this);
  _done = !1;
  _queuedChunks = null;
  _requests = [];
  constructor(t) {
    super(t);
    const {
        pdfDataRangeTransport: e,
        disableRange: i,
        disableStream: s,
      } = t._source,
      { length: n, contentDispositionFilename: r } = e;
    this._queuedChunks = t._queuedChunks || [];
    for (const o of this._queuedChunks) this._loaded += o.byteLength;
    ((this._done = t._progressiveDone),
      (this._contentLength = n),
      (this._isStreamingSupported = !s),
      (this._isRangeSupported = !i),
      Z(r) && (this._filename = r),
      this._headersCapability.resolve());
    const a = this._loaded;
    Promise.resolve().then(() => {
      a > 0 && this._loaded === a && this._callOnProgress();
    });
  }
  _enqueue(t) {
    this._done ||
      (this._requests.length > 0
        ? this._requests.shift().resolve({ value: t, done: !1 })
        : this._queuedChunks.push(t),
      (this._loaded += t.byteLength),
      this._callOnProgress());
  }
  async read() {
    if (this._queuedChunks.length > 0)
      return { value: this._queuedChunks.shift(), done: !1 };
    if (this._done) return { value: void 0, done: !0 };
    const t = Promise.withResolvers();
    return (this._requests.push(t), t.promise);
  }
  cancel(t) {
    ((this._done = !0), this.#yn());
  }
  progressiveDone() {
    ((this._done ||= !0), 0 === this._queuedChunks.length && this.#yn());
  }
}
class Ti extends xi {
  #yn = Ei.bind(this);
  onDone = null;
  _begin = -1;
  _done = !1;
  _queuedChunk = null;
  _requests = [];
  constructor(t, e, i) {
    (super(t, e, i), (this._begin = e));
  }
  _enqueue(t) {
    this._done ||
      (0 === this._requests.length
        ? (this._queuedChunk = t)
        : (this._requests.shift().resolve({ value: t, done: !1 }), this.#yn()),
      (this._done = !0),
      this.onDone?.());
  }
  async read() {
    if (this._queuedChunk) {
      const t = this._queuedChunk;
      return ((this._queuedChunk = null), { value: t, done: !1 });
    }
    if (this._done) return { value: void 0, done: !0 };
    const t = Promise.withResolvers();
    return (this._requests.push(t), t.promise);
  }
  cancel(t) {
    ((this._done = !0), this.#yn(), this.onDone?.());
  }
}
function Mi(t, e) {
  const i = new Headers();
  if (!t || !e || "object" != typeof e) return i;
  for (const s in e) {
    const t = e[s];
    void 0 !== t && i.append(s, t);
  }
  return i;
}
function Di(t) {
  return URL.parse(t)?.origin ?? null;
}
function Pi({
  responseHeaders: t,
  isHttp: e,
  rangeChunkSize: i,
  disableRange: s,
}) {
  const n = { allowRangeRequests: !1, suggestedLength: void 0 },
    r = parseInt(t.get("Content-Length"), 10);
  return Number.isInteger(r)
    ? ((n.suggestedLength = r),
      r <= 2 * i ||
        s ||
        !e ||
        "bytes" !== t.get("Accept-Ranges") ||
        "identity" !== (t.get("Content-Encoding") || "identity") ||
        (n.allowRangeRequests = !0),
      n)
    : n;
}
function ki(t) {
  const e = t.get("Content-Disposition");
  if (e) {
    let t = (function (t) {
      let e = !0,
        i = s("filename\\*", "i").exec(t);
      if (i) {
        i = i[1];
        let t = a(i);
        return ((t = unescape(t)), (t = o(t)), (t = l(t)), r(t));
      }
      if (
        ((i = (function (t) {
          const e = [];
          let i;
          const n = s("filename\\*((?!0\\d)\\d+)(\\*?)", "ig");
          for (; null !== (i = n.exec(t)); ) {
            let [, t, s, n] = i;
            if (((t = parseInt(t, 10)), t in e)) {
              if (0 === t) break;
            } else e[t] = [s, n];
          }
          const r = [];
          for (let s = 0; s < e.length && s in e; ++s) {
            let [t, i] = e[s];
            ((i = a(i)),
              t && ((i = unescape(i)), 0 === s && (i = o(i))),
              r.push(i));
          }
          return r.join("");
        })(t)),
        i)
      )
        return r(l(i));
      if (((i = s("filename", "i").exec(t)), i)) {
        i = i[1];
        let t = a(i);
        return ((t = l(t)), r(t));
      }
      function s(t, e) {
        return new RegExp(
          "(?:^|;)\\s*" +
            t +
            '\\s*=\\s*([^";\\s][^;\\s]*|"(?:[^"\\\\]|\\\\"?)+"?)',
          e,
        );
      }
      function n(t, i) {
        if (t) {
          if (!/^[\x00-\xFF]+$/.test(i)) return i;
          try {
            const s = new TextDecoder(t, { fatal: !0 }),
              n = I(i);
            ((i = s.decode(n)), (e = !1));
          } catch {}
        }
        return i;
      }
      function r(t) {
        return (
          e &&
            /[\x80-\xff]/.test(t) &&
            ((t = n("utf-8", t)), e && (t = n("iso-8859-1", t))),
          t
        );
      }
      function a(t) {
        if (t.startsWith('"')) {
          const e = t.slice(1).split('\\"');
          for (let t = 0; t < e.length; ++t) {
            const i = e[t].indexOf('"');
            (-1 !== i && ((e[t] = e[t].slice(0, i)), (e.length = t + 1)),
              (e[t] = e[t].replaceAll(/\\(.)/g, "$1")));
          }
          t = e.join('"');
        }
        return t;
      }
      function o(t) {
        const e = t.indexOf("'");
        return -1 === e
          ? t
          : n(t.slice(0, e), t.slice(e + 1).replace(/^[^']*'/, ""));
      }
      function l(t) {
        return !t.startsWith("=?") || /[\x00-\x19\x80-\xff]/.test(t)
          ? t
          : t.replaceAll(
              /=\?([\w-]*)\?([QqBb])\?((?:[^?]|\?(?!=))*)\?=/g,
              function (t, e, i, s) {
                if ("q" === i || "Q" === i)
                  return n(
                    e,
                    (s = (s = s.replaceAll("_", " ")).replaceAll(
                      /=([0-9a-fA-F]{2})/g,
                      function (t, e) {
                        return String.fromCharCode(parseInt(e, 16));
                      },
                    )),
                  );
                try {
                  s = atob(s);
                } catch {}
                return n(e, s);
              },
            );
      }
      return "";
    })(e);
    if (t.includes("%"))
      try {
        t = decodeURIComponent(t);
      } catch {}
    if (Z(t)) return t;
  }
  return null;
}
function Ii(t, e) {
  return new D(
    `Unexpected server response (${t}) while retrieving PDF "${e.href}".`,
    t,
    404 === t || (0 === t && "file:" === e.protocol),
  );
}
function Ri(t, e) {
  if (t !== e)
    throw new Error(`Expected range response-origin "${t}" to match "${e}".`);
}
function Bi(t, e, i, s) {
  return fetch(t, {
    method: "GET",
    headers: e,
    signal: s.signal,
    mode: "cors",
    credentials: i ? "include" : "same-origin",
    redirect: "follow",
  });
}
function Fi(t, e) {
  if (200 !== t && 206 !== t) throw Ii(t, e);
}
function Li(t) {
  if (t instanceof Uint8Array) return t.buffer;
  if (t instanceof ArrayBuffer) return t;
  throw new Error(`getArrayBuffer - unexpected data: ${t}`);
}
class Oi extends wi {
  _responseOrigin = null;
  constructor(t) {
    super(t, Ni, Ui);
    const { httpHeaders: e, url: i } = t;
    (w(
      /https?:/.test(i.protocol),
      "PDFFetchStream only supports http(s):// URLs.",
    ),
      (this.headers = Mi(!0, e)));
  }
}
class Ni extends Ai {
  _abortController = new AbortController();
  _reader = null;
  constructor(t) {
    super(t);
    const {
      disableRange: e,
      disableStream: i,
      length: s,
      rangeChunkSize: n,
      url: r,
      withCredentials: a,
    } = t._source;
    ((this._contentLength = s),
      (this._isStreamingSupported = !i),
      (this._isRangeSupported = !e));
    const o = new Headers(t.headers);
    Bi(r, o, a, this._abortController)
      .then((i) => {
        ((t._responseOrigin = Di(i.url)),
          Fi(i.status, r),
          (this._reader = i.body.getReader()));
        const s = i.headers,
          { allowRangeRequests: a, suggestedLength: o } = Pi({
            responseHeaders: s,
            isHttp: !0,
            rangeChunkSize: n,
            disableRange: e,
          });
        ((this._isRangeSupported = a),
          (this._contentLength = o || this._contentLength),
          (this._filename = ki(s)),
          !this._isStreamingSupported &&
            this._isRangeSupported &&
            this.cancel(new k("Streaming is disabled.")),
          this._headersCapability.resolve());
      })
      .catch(this._headersCapability.reject);
  }
  async read() {
    await this._headersCapability.promise;
    const { value: t, done: e } = await this._reader.read();
    return e
      ? { value: t, done: e }
      : ((this._loaded += t.byteLength),
        this._callOnProgress(),
        { value: Li(t), done: !1 });
  }
  cancel(t) {
    (this._reader?.cancel(t), this._abortController.abort());
  }
}
class Ui extends xi {
  _abortController = new AbortController();
  _readCapability = Promise.withResolvers();
  _reader = null;
  constructor(t, e, i) {
    super(t, e, i);
    const { url: s, withCredentials: n } = t._source,
      r = new Headers(t.headers);
    (r.append("Range", `bytes=${e}-${i - 1}`),
      Bi(s, r, n, this._abortController)
        .then((e) => {
          (Ri(Di(e.url), t._responseOrigin),
            Fi(e.status, s),
            (this._reader = e.body.getReader()),
            this._readCapability.resolve());
        })
        .catch(this._readCapability.reject));
  }
  async read() {
    await this._readCapability.promise;
    const { value: t, done: e } = await this._reader.read();
    return e ? { value: t, done: e } : { value: Li(t), done: !1 };
  }
  cancel(t) {
    (this._reader?.cancel(t), this._abortController.abort());
  }
}
class zi extends wi {
  #wn = new WeakMap();
  _responseOrigin = null;
  constructor(t) {
    super(t, Hi, ji);
    const { httpHeaders: e, url: i } = t;
    ((this.url = i),
      (this.isHttp = /https?:/.test(i.protocol)),
      (this.headers = Mi(this.isHttp, e)));
  }
  _request(t) {
    const e = new XMLHttpRequest(),
      i = {
        validateStatus: null,
        onHeadersReceived: t.onHeadersReceived,
        onDone: t.onDone,
        onError: t.onError,
        onProgress: t.onProgress,
      };
    (this.#wn.set(e, i),
      e.open("GET", this.url),
      (e.withCredentials = this._source.withCredentials));
    for (const [s, n] of this.headers) e.setRequestHeader(s, n);
    return (
      this.isHttp && "begin" in t && "end" in t
        ? (e.setRequestHeader("Range", `bytes=${t.begin}-${t.end - 1}`),
          (i.validateStatus = (t) => 206 === t || 200 === t))
        : (i.validateStatus = (t) => 200 === t),
      (e.responseType = "arraybuffer"),
      w(t.onError, "Expected `onError` callback to be provided."),
      (e.onerror = () => t.onError(e.status)),
      (e.onreadystatechange = this.#An.bind(this, e)),
      (e.onprogress = this.#xn.bind(this, e)),
      e.send(null),
      e
    );
  }
  #xn(t, e) {
    const i = this.#wn.get(t);
    i?.onProgress?.(e);
  }
  #An(t, e) {
    const i = this.#wn.get(t);
    if (!i) return;
    if (
      (t.readyState >= 2 &&
        i.onHeadersReceived &&
        (i.onHeadersReceived(), delete i.onHeadersReceived),
      4 !== t.readyState)
    )
      return;
    if (!this.#wn.has(t)) return;
    if ((this.#wn.delete(t), 0 === t.status && this.isHttp))
      return void i.onError(t.status);
    const s = t.status || 200;
    if (!i.validateStatus(s)) return void i.onError(t.status);
    const n = "string" != typeof (r = t.response) ? r : I(r).buffer;
    var r;
    if (206 === s) {
      const e = t.getResponseHeader("Content-Range");
      /bytes (\d+)-(\d+)\/(\d+)/.test(e) ? i.onDone(n) : i.onError(0);
    } else n ? i.onDone(n) : i.onError(t.status);
  }
  _abortRequest(t) {
    this.#wn.has(t) && (this.#wn.delete(t), t.abort());
  }
  getRangeReader(t, e) {
    const i = super.getRangeReader(t, e);
    return (i && (i.onClosed = () => this._rangeReaders.delete(i)), i);
  }
}
class Hi extends Ai {
  #yn = Ei.bind(this);
  _cachedChunks = [];
  _done = !1;
  _requests = [];
  _storedError = null;
  constructor(t) {
    super(t);
    const { length: e } = t._source;
    ((this._contentLength = e),
      (this._fullRequestXhr = t._request({
        onHeadersReceived: this.#Sn.bind(this),
        onDone: this.#En.bind(this),
        onError: this.#Cn.bind(this),
        onProgress: this.#xn.bind(this),
      })));
  }
  #Sn() {
    const t = this._stream,
      { disableRange: e, rangeChunkSize: i } = t._source,
      s = this._fullRequestXhr;
    t._responseOrigin = Di(s.responseURL);
    const n = s.getAllResponseHeaders(),
      r = new Headers(
        n
          ? n
              .trimStart()
              .replace(/[^\S ]+$/, "")
              .split(/[\r\n]+/)
              .map((t) => {
                const [e, ...i] = t.split(": ");
                return [e, i.join(": ")];
              })
          : [],
      ),
      { allowRangeRequests: a, suggestedLength: o } = Pi({
        responseHeaders: r,
        isHttp: t.isHttp,
        rangeChunkSize: i,
        disableRange: e,
      });
    (a && (this._isRangeSupported = !0),
      (this._contentLength = o || this._contentLength),
      (this._filename = ki(r)),
      this._isRangeSupported && t._abortRequest(s),
      this._headersCapability.resolve());
  }
  #En(t) {
    (this._requests.length > 0
      ? this._requests.shift().resolve({ value: t, done: !1 })
      : this._cachedChunks.push(t),
      (this._done = !0),
      0 === this._cachedChunks.length && this.#yn());
  }
  #Cn(t) {
    ((this._storedError = Ii(t, this._stream.url)),
      this._headersCapability.reject(this._storedError));
    for (const e of this._requests) e.reject(this._storedError);
    ((this._requests.length = 0), (this._cachedChunks.length = 0));
  }
  #xn(t) {
    this.onProgress?.({
      loaded: t.loaded,
      total: t.lengthComputable ? t.total : this._contentLength,
    });
  }
  async read() {
    if ((await this._headersCapability.promise, this._storedError))
      throw this._storedError;
    if (this._cachedChunks.length > 0)
      return { value: this._cachedChunks.shift(), done: !1 };
    if (this._done) return { value: void 0, done: !0 };
    const t = Promise.withResolvers();
    return (this._requests.push(t), t.promise);
  }
  cancel(t) {
    ((this._done = !0),
      this._headersCapability.reject(t),
      this.#yn(),
      this._stream._abortRequest(this._fullRequestXhr),
      (this._fullRequestXhr = null));
  }
}
class ji extends xi {
  #yn = Ei.bind(this);
  onClosed = null;
  _done = !1;
  _queuedChunk = null;
  _requests = [];
  _storedError = null;
  constructor(t, e, i) {
    (super(t, e, i),
      (this._requestXhr = t._request({
        begin: e,
        end: i,
        onHeadersReceived: this.#Sn.bind(this),
        onDone: this.#En.bind(this),
        onError: this.#Cn.bind(this),
        onProgress: null,
      })));
  }
  #Sn() {
    const t = Di(this._requestXhr?.responseURL);
    try {
      Ri(t, this._stream._responseOrigin);
    } catch (bn) {
      ((this._storedError = bn), this.#Cn(0));
    }
  }
  #En(t) {
    (this._requests.length > 0
      ? this._requests.shift().resolve({ value: t, done: !1 })
      : (this._queuedChunk = t),
      (this._done = !0),
      this.#yn(),
      this.onClosed?.());
  }
  #Cn(t) {
    this._storedError ??= Ii(t, this._stream.url);
    for (const e of this._requests) e.reject(this._storedError);
    ((this._requests.length = 0), (this._queuedChunk = null));
  }
  async read() {
    if (this._storedError) throw this._storedError;
    if (null !== this._queuedChunk) {
      const t = this._queuedChunk;
      return ((this._queuedChunk = null), { value: t, done: !1 });
    }
    if (this._done) return { value: void 0, done: !0 };
    const t = Promise.withResolvers();
    return (this._requests.push(t), t.promise);
  }
  cancel(t) {
    ((this._done = !0),
      this.#yn(),
      this._stream._abortRequest(this._requestXhr),
      this.onClosed?.());
  }
}
function Gi(t) {
  const { Readable: e } = process.getBuiltinModule("stream");
  return "function" == typeof e.toWeb
    ? e.toWeb(t)
    : process
        .getBuiltinModule("module")
        .createRequire(import.meta.url)("node-readable-to-web-readable-stream")
        .makeDefaultReadableStreamFromNodeReadable(t);
}
class Vi extends wi {
  constructor(t) {
    super(t, Wi, $i);
    const { url: e } = t;
    w("file:" === e.protocol, "PDFNodeStream only supports file:// URLs.");
  }
}
class Wi extends Ai {
  _reader = null;
  constructor(t) {
    super(t);
    const {
      disableRange: e,
      disableStream: i,
      length: s,
      rangeChunkSize: n,
      url: r,
    } = t._source;
    ((this._contentLength = s),
      (this._isStreamingSupported = !i),
      (this._isRangeSupported = !e));
    const a = process.getBuiltinModule("fs");
    a.promises
      .lstat(r)
      .then((t) => {
        const e = Gi(a.createReadStream(r));
        this._reader = e.getReader();
        const { size: i } = t;
        (i <= 2 * n && (this._isRangeSupported = !1),
          (this._contentLength = i),
          !this._isStreamingSupported &&
            this._isRangeSupported &&
            this.cancel(new k("Streaming is disabled.")),
          this._headersCapability.resolve());
      })
      .catch((t) => {
        ("ENOENT" === t.code && (t = Ii(0, r)),
          this._headersCapability.reject(t));
      });
  }
  async read() {
    await this._headersCapability.promise;
    const { value: t, done: e } = await this._reader.read();
    return e
      ? { value: t, done: e }
      : ((this._loaded += t.byteLength),
        this._callOnProgress(),
        { value: Li(t), done: !1 });
  }
  cancel(t) {
    this._reader?.cancel(t);
  }
}
class $i extends xi {
  _readCapability = Promise.withResolvers();
  _reader = null;
  constructor(t, e, i) {
    super(t, e, i);
    const { url: s } = t._source,
      n = process.getBuiltinModule("fs");
    try {
      const t = Gi(n.createReadStream(s, { start: e, end: i - 1 }));
      ((this._reader = t.getReader()), this._readCapability.resolve());
    } catch (r) {
      this._readCapability.reject(r);
    }
  }
  async read() {
    await this._readCapability.promise;
    const { value: t, done: e } = await this._reader.read();
    return e ? { value: t, done: e } : { value: Li(t), done: !1 };
  }
  cancel(t) {
    this._reader?.cancel(t);
  }
}
const Xi = Symbol("INITIAL_DATA"),
  qi = () => ({ ...Promise.withResolvers(), data: Xi });
class Ki {
  #_n = new Map();
  #Tn(t) {
    return this.#_n.getOrInsertComputed(t, qi);
  }
  get(t, e = null) {
    if (e) {
      const i = this.#Tn(t);
      return (i.promise.then(() => e(i.data)), null);
    }
    const i = this.#_n.get(t);
    if (!i || i.data === Xi)
      throw new Error(`Requesting object that isn't resolved yet ${t}.`);
    return i.data;
  }
  has(t) {
    const e = this.#_n.get(t);
    return !!e && e.data !== Xi;
  }
  delete(t) {
    const e = this.#_n.get(t);
    return !(!e || e.data === Xi || (this.#_n.delete(t), 0));
  }
  resolve(t, e = null) {
    const i = this.#Tn(t);
    ((i.data = e), i.resolve());
  }
  clear() {
    for (const { data: t } of this.#_n.values()) t?.bitmap?.close();
    this.#_n.clear();
  }
  *[Symbol.iterator]() {
    for (const [t, { data: e }] of this.#_n) e !== Xi && (yield [t, e]);
  }
}
class Yi {
  #Mn = Promise.withResolvers();
  #Ot = null;
  #Dn = !1;
  #Pn = !!globalThis.FontInspector?.enabled;
  #kn = null;
  #In = null;
  #Rn = 0;
  #Bn = 0;
  #Fn = null;
  #Ln = null;
  #On = 0;
  #Nn = 0;
  #Un = Object.create(null);
  #zn = [];
  #Hn = null;
  #jn = [];
  #Gn = new WeakMap();
  #Vn = null;
  static #Wn = new Map();
  static #$n = new Map();
  static #Xn = new WeakMap();
  static #qn = null;
  static #Kn = new Set();
  constructor({ textContentSource: t, container: e, viewport: i }) {
    if (t instanceof ReadableStream) this.#Hn = t;
    else {
      if ("object" != typeof t)
        throw new Error('No "textContentSource" parameter specified.');
      this.#Hn = new ReadableStream({
        start(e) {
          (e.enqueue(t), e.close());
        },
      });
    }
    ((this.#Ot = this.#Ln = e),
      (this.#Nn = i.scale * ut.pixelRatio),
      (this.#On = i.rotation),
      (this.#In = { div: null, properties: null, ctx: null }));
    const { pageWidth: s, pageHeight: n, pageX: r, pageY: a } = i.rawDims;
    ((this.#Vn = [1, 0, 0, -1, -r, a + n]),
      (this.#Bn = s),
      (this.#Rn = n),
      Yi.#Yn(),
      e.style.setProperty("--min-font-size", Yi.#qn),
      dt(e, i),
      this.#Mn.promise
        .finally(() => {
          (Yi.#Kn.delete(this), (this.#In = null), (this.#Un = null));
        })
        .catch(() => {}));
  }
  static get fontFamilyMap() {
    const { isWindows: t, isFirefox: e } = R.platform;
    return E(
      this,
      "fontFamilyMap",
      new Map([
        ["sans-serif", (t && e ? "Calibri, " : "") + "sans-serif"],
        ["monospace", (t && e ? "Lucida Console, " : "") + "monospace"],
      ]),
    );
  }
  render() {
    const t = () => {
      this.#Fn.read().then(({ value: e, done: i }) => {
        i
          ? this.#Mn.resolve()
          : ((this.#kn ??= e.lang),
            Object.assign(this.#Un, e.styles),
            this.#Jn(e.items),
            t());
      }, this.#Mn.reject);
    };
    return (
      (this.#Fn = this.#Hn.getReader()),
      Yi.#Kn.add(this),
      t(),
      this.#Mn.promise
    );
  }
  update({ viewport: t, onBefore: e = null }) {
    const i = t.scale * ut.pixelRatio,
      s = t.rotation;
    if (
      (s !== this.#On && (e?.(), (this.#On = s), dt(this.#Ln, { rotation: s })),
      i !== this.#Nn)
    ) {
      (e?.(), (this.#Nn = i));
      const t = { div: null, properties: null, ctx: Yi.#Qn(this.#kn) };
      for (const e of this.#jn)
        ((t.properties = this.#Gn.get(e)), (t.div = e), this.#Zn(t));
    }
  }
  cancel() {
    const t = new k("TextLayer task cancelled.");
    (this.#Fn?.cancel(t).catch(() => {}),
      (this.#Fn = null),
      this.#Mn.reject(t));
  }
  get textDivs() {
    return this.#jn;
  }
  get textContentItemsStr() {
    return this.#zn;
  }
  #Jn(t) {
    if (this.#Dn) return;
    this.#In.ctx ??= Yi.#Qn(this.#kn);
    const e = this.#jn,
      i = this.#zn;
    for (const s of t) {
      if (e.length > 1e5) return (v(), void (this.#Dn = !0));
      if (void 0 !== s.str) (i.push(s.str), this.#tr(s));
      else if (
        "beginMarkedContentProps" === s.type ||
        "beginMarkedContent" === s.type
      ) {
        const t = this.#Ot;
        ((this.#Ot = document.createElement("span")),
          this.#Ot.classList.add("markedContent"),
          s.id && this.#Ot.setAttribute("id", `${s.id}`),
          "Artifact" === s.tag && (this.#Ot.ariaHidden = !0),
          t.append(this.#Ot));
      } else "endMarkedContent" === s.type && (this.#Ot = this.#Ot.parentNode);
    }
  }
  #tr(t) {
    const e = document.createElement("span"),
      i = {
        angle: 0,
        canvasWidth: 0,
        hasText: "" !== t.str,
        hasEOL: t.hasEOL,
        fontSize: 0,
      };
    this.#jn.push(e);
    const s = F.transform(this.#Vn, t.transform);
    let n = Math.atan2(s[1], s[0]);
    const r = this.#Un[t.fontName];
    r.vertical && (n += Math.PI / 2);
    let a = (this.#Pn && r.fontSubstitution) || r.fontFamily;
    a = Yi.fontFamilyMap.get(a) || a;
    const o = Math.hypot(s[2], s[3]),
      l = o * Yi.#er(a, r, this.#kn);
    let h, c;
    0 === n
      ? ((h = s[4]), (c = s[5] - l))
      : ((h = s[4] + l * Math.sin(n)), (c = s[5] - l * Math.cos(n)));
    const d = e.style;
    ((d.left = `${((100 * h) / this.#Bn).toFixed(2)}%`),
      (d.top = `${((100 * c) / this.#Rn).toFixed(2)}%`),
      d.setProperty("--font-height", `${o.toFixed(2)}px`),
      (d.fontFamily = a),
      (i.fontSize = o),
      e.setAttribute("role", "presentation"),
      (e.textContent = t.str),
      (e.dir = t.dir),
      this.#Pn &&
        (e.dataset.fontName = r.fontSubstitutionLoadedName || t.fontName),
      0 !== n && (i.angle = n * (180 / Math.PI)));
    let u = !1;
    if (t.str.length > 1) u = !0;
    else if (" " !== t.str && t.transform[0] !== t.transform[3]) {
      const e = Math.abs(t.transform[0]),
        i = Math.abs(t.transform[3]);
      e !== i && Math.max(e, i) / Math.min(e, i) > 1.5 && (u = !0);
    }
    if (
      (u && (i.canvasWidth = r.vertical ? t.height : t.width),
      this.#Gn.set(e, i),
      (this.#In.div = e),
      (this.#In.properties = i),
      this.#Zn(this.#In),
      i.hasText && this.#Ot.append(e),
      i.hasEOL)
    ) {
      const t = document.createElement("br");
      (t.setAttribute("role", "presentation"), this.#Ot.append(t));
    }
  }
  #Zn(t) {
    const { div: e, properties: i, ctx: s } = t,
      { style: n } = e;
    if (0 !== i.canvasWidth && i.hasText) {
      const { fontFamily: t } = n,
        { canvasWidth: r, fontSize: a } = i;
      Yi.#ir(s, a * this.#Nn, t);
      const { width: o } = s.measureText(e.textContent);
      o > 0 && n.setProperty("--scale-x", (r * this.#Nn) / o);
    }
    0 !== i.angle && n.setProperty("--rotate", `${i.angle}deg`);
  }
  static cleanup() {
    if (!(this.#Kn.size > 0)) {
      this.#Wn.clear();
      for (const { canvas: t } of this.#$n.values()) t.remove();
      this.#$n.clear();
    }
  }
  static #Qn(t = null) {
    let e = this.#$n.get((t ||= ""));
    if (!e) {
      const i = document.createElement("canvas");
      ((i.className = "hiddenCanvasElement"),
        (i.lang = t),
        document.body.append(i),
        (e = i.getContext("2d", { alpha: !1, willReadFrequently: !0 })),
        this.#$n.set(t, e),
        this.#Xn.set(e, { size: 0, family: "" }));
    }
    return e;
  }
  static #ir(t, e, i) {
    const s = this.#Xn.get(t);
    (e === s.size && i === s.family) ||
      ((t.font = `${e}px ${i}`), (s.size = e), (s.family = i));
  }
  static #Yn() {
    if (null !== this.#qn) return;
    const t = document.createElement("div");
    ((t.style.opacity = 0),
      (t.style.lineHeight = 1),
      (t.style.fontSize = "1px"),
      (t.style.position = "absolute"),
      (t.textContent = "X"),
      document.body.append(t),
      (this.#qn = t.getBoundingClientRect().height),
      t.remove());
  }
  static #er(t, e, i) {
    const s = this.#Wn.get(t);
    if (s) return s;
    const n = this.#Qn(i);
    ((n.canvas.width = n.canvas.height = 30), this.#ir(n, 30, t));
    const r = n.measureText(""),
      a = r.fontBoundingBoxAscent,
      o = Math.abs(r.fontBoundingBoxDescent);
    n.canvas.width = n.canvas.height = 0;
    let l = 0.8;
    return (
      a
        ? (l = a / (a + o))
        : (R.platform.isFirefox,
          e.ascent ? (l = e.ascent) : e.descent && (l = 1 + e.descent)),
      this.#Wn.set(t, l),
      l
    );
  }
}
function Ji(t = {}) {
  "string" == typeof t || t instanceof URL
    ? (t = { url: t })
    : (t instanceof ArrayBuffer || ArrayBuffer.isView(t)) && (t = { data: t });
  const e = new Qi(),
    { docId: i } = e,
    n = t.url
      ? (function (t) {
          if (t instanceof URL) return t;
          if ("string" == typeof t) {
            if (s) {
              if (/^[a-z][a-z0-9\-+.]+:/i.test(t)) return new URL(t);
              const e = process.getBuiltinModule("url");
              return new URL(e.pathToFileURL(t));
            }
            const e = URL.parse(t, window.location);
            if (e) return e;
          }
          throw new Error(
            "Invalid PDF url data: either string or URL-object is expected in the url property.",
          );
        })(t.url)
      : null,
    r = t.data
      ? (function (t) {
          if (s && "undefined" != typeof Buffer && t instanceof Buffer)
            throw new Error(
              "Please provide binary data as `Uint8Array`, rather than `Buffer`.",
            );
          if (t instanceof Uint8Array && t.byteLength === t.buffer.byteLength)
            return t;
          if ("string" == typeof t) return I(t);
          if (
            t instanceof ArrayBuffer ||
            ArrayBuffer.isView(t) ||
            ("object" == typeof t && !isNaN(t?.length))
          )
            return new Uint8Array(t);
          throw new Error(
            "Invalid PDF binary data: either TypedArray, string, or array-like object is expected in the data property.",
          );
        })(t.data)
      : null,
    a = t.httpHeaders || null,
    o = !0 === t.withCredentials,
    l = t.password ?? null,
    h = t.range instanceof Zi ? t.range : null,
    c =
      Number.isInteger(t.rangeChunkSize) && t.rangeChunkSize > 0
        ? t.rangeChunkSize
        : 65536;
  let d = t.worker instanceof is ? t.worker : null;
  const u = t.verbosity,
    p =
      "string" != typeof t.docBaseUrl || Q(t.docBaseUrl) ? null : t.docBaseUrl,
    g = ee(t.cMapUrl),
    m = !1 !== t.cMapPacked,
    b = t.CMapReaderFactory || (s ? Ae : de),
    v = ee(t.iccUrl),
    y = ee(t.standardFontDataUrl),
    w = t.StandardFontDataFactory || (s ? xe : me),
    A = ee(t.wasmUrl),
    x = t.WasmFactory || (s ? Se : be),
    S = !0 !== t.stopAtErrors,
    E =
      Number.isInteger(t.maxImageSize) && t.maxImageSize > -1
        ? t.maxImageSize
        : -1,
    C = !1 !== t.isEvalSupported,
    _ =
      "boolean" == typeof t.isOffscreenCanvasSupported
        ? t.isOffscreenCanvasSupported
        : !s,
    T =
      "boolean" == typeof t.isImageDecoderSupported
        ? t.isImageDecoderSupported
        : !s && (R.platform.isFirefox || !globalThis.chrome),
    M = Number.isInteger(t.canvasMaxAreaInBytes) ? t.canvasMaxAreaInBytes : -1,
    D = "boolean" == typeof t.disableFontFace ? t.disableFontFace : s,
    P = !0 === t.fontExtraProperties,
    k = !0 === t.enableXfa,
    B = t.ownerDocument || globalThis.document,
    F = !0 === t.disableRange,
    L = !0 === t.disableStream,
    O = !0 === t.disableAutoFetch,
    N = !0 === t.pdfBug,
    U = t.CanvasFactory || (s ? we : he),
    z = t.FilterFactory || (s ? ye : pe),
    H = !0 === t.enableHWA,
    j = !1 !== t.useWasm,
    G = t.pagesMapper || new Ct(),
    V = h ? h.length : (t.length ?? NaN),
    W = "boolean" == typeof t.useSystemFonts ? t.useSystemFonts : !s && !D,
    $ =
      "boolean" == typeof t.useWorkerFetch
        ? t.useWorkerFetch
        : !!(
            b === de &&
            w === me &&
            x === be &&
            g &&
            y &&
            A &&
            st(g, document.baseURI) &&
            st(y, document.baseURI) &&
            st(A, document.baseURI)
          );
  var X;
  ((X = u), Number.isInteger(X) && (f = X));
  const q = {
    canvasFactory: new U({ ownerDocument: B, enableHWA: H }),
    filterFactory: new z({ docId: i, ownerDocument: B }),
    cMapReaderFactory: $ ? null : new b({ baseUrl: g, isCompressed: m }),
    standardFontDataFactory: $ ? null : new w({ baseUrl: y }),
    wasmFactory: $ ? null : new x({ baseUrl: A }),
  };
  d ||
    ((d = is.create({ verbosity: u, port: mi.workerPort })), (e._worker = d));
  const K = {
      docId: i,
      apiVersion: "5.5.207",
      data: r,
      password: l,
      disableAutoFetch: O,
      rangeChunkSize: c,
      length: V,
      docBaseUrl: p,
      enableXfa: k,
      evaluatorOptions: {
        maxImageSize: E,
        disableFontFace: D,
        ignoreErrors: S,
        isEvalSupported: C,
        isOffscreenCanvasSupported: _,
        isImageDecoderSupported: T,
        canvasMaxAreaInBytes: M,
        fontExtraProperties: P,
        useSystemFonts: W,
        useWasm: j,
        useWorkerFetch: $,
        cMapUrl: g,
        iccUrl: v,
        standardFontDataUrl: y,
        wasmUrl: A,
      },
    },
    Y = {
      ownerDocument: B,
      pdfBug: N,
      styleElement: null,
      enableHWA: H,
      loadingParams: { disableAutoFetch: O, enableXfa: k },
    };
  return (
    d.promise
      .then(function () {
        if (e.destroyed) throw new Error("Loading aborted");
        if (d.destroyed) throw new Error("Worker was destroyed");
        const t = d.messageHandler.sendWithPromise(
          "GetDocRequest",
          K,
          r ? [r.buffer] : null,
        );
        let l;
        if (h)
          l = new Ci({
            pdfDataRangeTransport: h,
            disableRange: F,
            disableStream: L,
          });
        else if (!r) {
          if (!n) throw new Error("getDocument - no `url` parameter provided.");
          const t = st(n) ? Oi : s ? Vi : zi;
          l = new t({
            url: n,
            length: V,
            httpHeaders: a,
            withCredentials: o,
            rangeChunkSize: c,
            disableRange: F,
            disableStream: L,
          });
        }
        return t.then((t) => {
          if (e.destroyed) throw new Error("Loading aborted");
          if (d.destroyed) throw new Error("Worker was destroyed");
          const s = new oe(i, t, d.port),
            n = new ss(s, e, l, Y, q, G);
          ((e._transport = n), s.send("Ready", null));
        });
      })
      .catch(e._capability.reject),
    e
  );
}
class Qi {
  static #fs = 0;
  _capability = Promise.withResolvers();
  _transport = null;
  _worker = null;
  docId = "d" + Qi.#fs++;
  destroyed = !1;
  onPassword = null;
  onProgress = null;
  get promise() {
    return this._capability.promise;
  }
  async destroy() {
    this.destroyed = !0;
    try {
      (this._worker?.port && (this._worker._pendingDestroy = !0),
        await this._transport?.destroy());
    } catch (bn) {
      throw (this._worker?.port && delete this._worker._pendingDestroy, bn);
    }
    ((this._transport = null), this._worker?.destroy(), (this._worker = null));
  }
  async getData() {
    return this._transport.getData();
  }
}
class Zi {
  #Mn = Promise.withResolvers();
  #sr = [];
  #nr = [];
  #rr = [];
  constructor(t, e, i = !1, s = null) {
    ((this.length = t),
      (this.initialData = e),
      (this.progressiveDone = i),
      (this.contentDispositionFilename = s),
      Object.defineProperty(this, "onDataProgress", { value: () => {} }));
  }
  addRangeListener(t) {
    this.#rr.push(t);
  }
  addProgressiveReadListener(t) {
    this.#nr.push(t);
  }
  addProgressiveDoneListener(t) {
    this.#sr.push(t);
  }
  onDataRange(t, e) {
    for (const i of this.#rr) i(t, e);
  }
  onDataProgressiveRead(t) {
    this.#Mn.promise.then(() => {
      for (const e of this.#nr) e(t);
    });
  }
  onDataProgressiveDone() {
    this.#Mn.promise.then(() => {
      for (const t of this.#sr) t();
    });
  }
  transportReady() {
    this.#Mn.resolve();
  }
  requestDataRange(t, e) {
    y("Abstract method PDFDataRangeTransport.requestDataRange");
  }
  abort() {}
}
class ts {
  constructor(t, e) {
    ((this._pdfInfo = t), (this._transport = e));
  }
  get pagesMapper() {
    return this._transport.pagesMapper;
  }
  get annotationStorage() {
    return this._transport.annotationStorage;
  }
  get canvasFactory() {
    return this._transport.canvasFactory;
  }
  get filterFactory() {
    return this._transport.filterFactory;
  }
  get numPages() {
    return this._pdfInfo.numPages;
  }
  get fingerprints() {
    return this._pdfInfo.fingerprints;
  }
  get isPureXfa() {
    return E(this, "isPureXfa", !!this._transport._htmlForXfa);
  }
  get allXfaHtml() {
    return this._transport._htmlForXfa;
  }
  getPage(t) {
    return this._transport.getPage(t);
  }
  getPageIndex(t) {
    return this._transport.getPageIndex(t);
  }
  getDestinations() {
    return this._transport.getDestinations();
  }
  getDestination(t) {
    return this._transport.getDestination(t);
  }
  getPageLabels() {
    return this._transport.getPageLabels();
  }
  getPageLayout() {
    return this._transport.getPageLayout();
  }
  getPageMode() {
    return this._transport.getPageMode();
  }
  getViewerPreferences() {
    return this._transport.getViewerPreferences();
  }
  getOpenAction() {
    return this._transport.getOpenAction();
  }
  getAttachments() {
    return this._transport.getAttachments();
  }
  getAnnotationsByType(t, e) {
    return this._transport.getAnnotationsByType(t, e);
  }
  getJSActions() {
    return this._transport.getDocJSActions();
  }
  getOutline() {
    return this._transport.getOutline();
  }
  getOptionalContentConfig({ intent: t = "display" } = {}) {
    const { renderingIntent: e } = this._transport.getRenderingIntent(t);
    return this._transport.getOptionalContentConfig(e);
  }
  getPermissions() {
    return this._transport.getPermissions();
  }
  getMetadata() {
    return this._transport.getMetadata();
  }
  getMarkInfo() {
    return this._transport.getMarkInfo();
  }
  getData() {
    return this._transport.getData();
  }
  saveDocument() {
    return this._transport.saveDocument();
  }
  extractPages(t) {
    return this._transport.extractPages(t);
  }
  getDownloadInfo() {
    return this._transport.downloadInfoCapability.promise;
  }
  cleanup(t = !1) {
    return this._transport.startCleanup(t || this.isPureXfa);
  }
  destroy() {
    return this.loadingTask.destroy();
  }
  cachedPageNumber(t) {
    return this._transport.cachedPageNumber(t);
  }
  get loadingParams() {
    return this._transport.loadingParams;
  }
  get loadingTask() {
    return this._transport.loadingTask;
  }
  getFieldObjects() {
    return this._transport.getFieldObjects();
  }
  hasJSActions() {
    return this._transport.hasJSActions();
  }
  getCalculationOrderIds() {
    return this._transport.getCalculationOrderIds();
  }
}
class es {
  #ar = !1;
  #or = null;
  constructor(t, e, i, s, n = !1) {
    ((this._pageIndex = t),
      (this._pageInfo = e),
      (this._transport = i),
      (this._stats = n ? new it() : null),
      (this._pdfBug = n),
      (this.commonObjs = i.commonObjs),
      (this.objs = new Ki()),
      (this._intentStates = new Map()),
      (this.destroyed = !1),
      (this.recordedBBoxes = null),
      (this.#or = s));
  }
  get pageNumber() {
    return this._pageIndex + 1;
  }
  set pageNumber(t) {
    this._pageIndex = t - 1;
  }
  get rotate() {
    return this._pageInfo.rotate;
  }
  get ref() {
    return this._pageInfo.ref;
  }
  get userUnit() {
    return this._pageInfo.userUnit;
  }
  get view() {
    return this._pageInfo.view;
  }
  getViewport({
    scale: t,
    rotation: e = this.rotate,
    offsetX: i = 0,
    offsetY: s = 0,
    dontFlip: n = !1,
  } = {}) {
    return new Y({
      viewBox: this.view,
      userUnit: this.userUnit,
      scale: t,
      rotation: e,
      offsetX: i,
      offsetY: s,
      dontFlip: n,
    });
  }
  getAnnotations({ intent: t = "display" } = {}) {
    const { renderingIntent: e } = this._transport.getRenderingIntent(t);
    return this._transport.getAnnotations(this._pageIndex, e);
  }
  getJSActions() {
    return this._transport.getPageJSActions(this._pageIndex);
  }
  get filterFactory() {
    return this._transport.filterFactory;
  }
  get isPureXfa() {
    return E(this, "isPureXfa", !!this._transport._htmlForXfa);
  }
  async getXfa() {
    return this._transport._htmlForXfa?.children[this._pageIndex] || null;
  }
  render({
    canvasContext: t,
    canvas: e = t.canvas,
    viewport: i,
    intent: s = "display",
    annotationMode: n = a.ENABLE,
    transform: r = null,
    background: o = null,
    optionalContentConfigPromise: l = null,
    annotationCanvasMap: h = null,
    pageColors: c = null,
    printAnnotationStorage: d = null,
    isEditing: u = !1,
    recordOperations: p = !1,
    operationsFilter: g = null,
  }) {
    this._stats?.time("Overall");
    const m = this._transport.getRenderingIntent(s, n, d, u),
      { renderingIntent: f, cacheKey: b } = m;
    ((this.#ar = !1), (l ||= this._transport.getOptionalContentConfig(f)));
    const v = this._intentStates.getOrInsertComputed(b, G);
    v.streamReaderCancelTimeout &&
      (clearTimeout(v.streamReaderCancelTimeout),
      (v.streamReaderCancelTimeout = null));
    const y = !!(4 & f);
    v.displayReadyCapability ||
      ((v.displayReadyCapability = Promise.withResolvers()),
      (v.operatorList = {
        fnArray: [],
        argsArray: [],
        lastChunk: !1,
        separateAnnots: null,
      }),
      this._stats?.time("Page Request"),
      this._pumpOperatorList(m));
    const w = Boolean(this._pdfBug && globalThis.StepperManager?.enabled),
      A = !this.recordedBBoxes && (p || w),
      x = (t) => {
        if ((v.renderTasks.delete(S), A)) {
          const t = S.gfx?.dependencyTracker.take();
          t &&
            (S.stepper &&
              S.stepper.setOperatorBBoxes(
                t,
                S.gfx.dependencyTracker.takeDebugMetadata(),
              ),
            p && (this.recordedBBoxes = t));
        }
        (y && (this.#ar = !0),
          this.#lr(),
          t
            ? (S.capability.reject(t),
              this._abortOperatorList({
                intentState: v,
                reason: t instanceof Error ? t : new Error(t),
              }))
            : S.capability.resolve(),
          this._stats &&
            (this._stats.timeEnd("Rendering"),
            this._stats.timeEnd("Overall"),
            globalThis.Stats?.enabled &&
              globalThis.Stats.add(this.pageNumber, this._stats)));
      },
      S = new rs({
        callback: x,
        params: {
          canvas: e,
          canvasContext: t,
          dependencyTracker: A ? new ke(e, v.operatorList.length, w) : null,
          viewport: i,
          transform: r,
          background: o,
        },
        objs: this.objs,
        commonObjs: this.commonObjs,
        annotationCanvasMap: h,
        operatorList: v.operatorList,
        pageIndex: this._pageIndex,
        canvasFactory: this._transport.canvasFactory,
        filterFactory: this._transport.filterFactory,
        useRequestAnimationFrame: !y,
        pdfBug: this._pdfBug,
        pageColors: c,
        enableHWA: this._transport.enableHWA,
        operationsFilter: g,
      });
    (v.renderTasks ||= new Set()).add(S);
    const E = S.task;
    return (
      Promise.all([v.displayReadyCapability.promise, l])
        .then(([t, e]) => {
          if (this.destroyed) x();
          else {
            if ((this._stats?.time("Rendering"), !(e.renderingIntent & f)))
              throw new Error(
                "Must use the same `intent`-argument when calling the `PDFPageProxy.render` and `PDFDocumentProxy.getOptionalContentConfig` methods.",
              );
            (S.initializeGraphics({
              transparency: t,
              optionalContentConfig: e,
            }),
              S.operatorListChanged());
          }
        })
        .catch(x),
      E
    );
  }
  getOperatorList({
    intent: t = "display",
    annotationMode: e = a.ENABLE,
    printAnnotationStorage: i = null,
    isEditing: s = !1,
  } = {}) {
    const n = this._transport.getRenderingIntent(t, e, i, s, !0),
      r = this._intentStates.getOrInsertComputed(n.cacheKey, G);
    let o;
    return (
      r.opListReadCapability ||
        ((o = Object.create(null)),
        (o.operatorListChanged = function () {
          r.operatorList.lastChunk &&
            (r.opListReadCapability.resolve(r.operatorList),
            r.renderTasks.delete(o));
        }),
        (r.opListReadCapability = Promise.withResolvers()),
        (r.renderTasks ||= new Set()).add(o),
        (r.operatorList = {
          fnArray: [],
          argsArray: [],
          lastChunk: !1,
          separateAnnots: null,
        }),
        this._stats?.time("Page Request"),
        this._pumpOperatorList(n)),
      r.opListReadCapability.promise
    );
  }
  streamTextContent({
    includeMarkedContent: t = !1,
    disableNormalization: e = !1,
  } = {}) {
    return this._transport.messageHandler.sendWithStream(
      "GetTextContent",
      {
        pageId: this.#or.getPageId(this._pageIndex + 1) - 1,
        pageIndex: this._pageIndex,
        includeMarkedContent: !0 === t,
        disableNormalization: !0 === e,
      },
      { highWaterMark: 100, size: (t) => t.items.length },
    );
  }
  async getTextContent(t = {}) {
    if (this._transport._htmlForXfa)
      return this.getXfa().then((t) => W.textContent(t));
    const e = this.streamTextContent(t),
      i = { items: [], styles: Object.create(null), lang: null };
    for await (const s of e)
      ((i.lang ??= s.lang),
        Object.assign(i.styles, s.styles),
        i.items.push(...s.items));
    return i;
  }
  getStructTree() {
    return this._transport.getStructTree(this._pageIndex);
  }
  _destroy() {
    this.destroyed = !0;
    const t = [];
    for (const e of this._intentStates.values())
      if (
        (this._abortOperatorList({
          intentState: e,
          reason: new Error("Page was destroyed."),
          force: !0,
        }),
        !e.opListReadCapability)
      )
        for (const i of e.renderTasks) (t.push(i.completed), i.cancel());
    return (this.objs.clear(), (this.#ar = !1), Promise.all(t));
  }
  cleanup(t = !1) {
    this.#ar = !0;
    const e = this.#lr();
    return (t && e && (this._stats &&= new it()), e);
  }
  #lr() {
    if (!this.#ar || this.destroyed) return !1;
    for (const {
      renderTasks: t,
      operatorList: e,
    } of this._intentStates.values())
      if (t.size > 0 || !e.lastChunk) return !1;
    return (this._intentStates.clear(), this.objs.clear(), (this.#ar = !1), !0);
  }
  _startRenderPage(t, e) {
    const i = this._intentStates.get(e);
    i &&
      (this._stats?.timeEnd("Page Request"),
      i.displayReadyCapability?.resolve(t));
  }
  _renderPageChunk(t, e) {
    for (let i = 0, s = t.length; i < s; i++)
      (e.operatorList.fnArray.push(t.fnArray[i]),
        e.operatorList.argsArray.push(t.argsArray[i]));
    ((e.operatorList.lastChunk = t.lastChunk),
      (e.operatorList.separateAnnots = t.separateAnnots));
    for (const i of e.renderTasks) i.operatorListChanged();
    t.lastChunk && this.#lr();
  }
  _pumpOperatorList({
    renderingIntent: t,
    cacheKey: e,
    annotationStorageSerializable: i,
    modifiedIds: s,
  }) {
    const { map: n, transfer: r } = i,
      a = this._transport.messageHandler
        .sendWithStream(
          "GetOperatorList",
          {
            pageId: this.#or.getPageId(this._pageIndex + 1) - 1,
            pageIndex: this._pageIndex,
            intent: t,
            cacheKey: e,
            annotationStorage: n,
            modifiedIds: s,
          },
          void 0,
          r,
        )
        .getReader(),
      o = this._intentStates.get(e);
    o.streamReader = a;
    const l = () => {
      a.read().then(
        ({ value: t, done: e }) => {
          e
            ? (o.streamReader = null)
            : this._transport.destroyed || (this._renderPageChunk(t, o), l());
        },
        (t) => {
          if (((o.streamReader = null), !this._transport.destroyed)) {
            if (o.operatorList) {
              o.operatorList.lastChunk = !0;
              for (const t of o.renderTasks) t.operatorListChanged();
              this.#lr();
            }
            if (o.displayReadyCapability) o.displayReadyCapability.reject(t);
            else {
              if (!o.opListReadCapability) throw t;
              o.opListReadCapability.reject(t);
            }
          }
        },
      );
    };
    l();
  }
  _abortOperatorList({ intentState: t, reason: e, force: i = !1 }) {
    if (t.streamReader) {
      if (
        (t.streamReaderCancelTimeout &&
          (clearTimeout(t.streamReaderCancelTimeout),
          (t.streamReaderCancelTimeout = null)),
        !i)
      ) {
        if (t.renderTasks.size > 0) return;
        if (e instanceof J) {
          let i = 100;
          return (
            e.extraDelay > 0 && e.extraDelay < 1e3 && (i += e.extraDelay),
            void (t.streamReaderCancelTimeout = setTimeout(() => {
              ((t.streamReaderCancelTimeout = null),
                this._abortOperatorList({
                  intentState: t,
                  reason: e,
                  force: !0,
                }));
            }, i))
          );
        }
      }
      if (
        (t.streamReader.cancel(new k(e.message)).catch(() => {}),
        (t.streamReader = null),
        !this._transport.destroyed)
      ) {
        for (const [e, i] of this._intentStates)
          if (i === t) {
            this._intentStates.delete(e);
            break;
          }
        this.cleanup();
      }
    }
  }
  get stats() {
    return this._stats;
  }
}
class is {
  #Mn = Promise.withResolvers();
  #hr = null;
  #sn = null;
  #cr = null;
  static #dr = 0;
  static #ur = !1;
  static #pr = new WeakMap();
  static {
    (s && ((this.#ur = !0), (mi.workerSrc ||= "./pdf.worker.mjs")),
      (this._isSameOrigin = (t, e) => {
        const i = URL.parse(t);
        if (!i?.origin || "null" === i.origin) return !1;
        const s = new URL(e, i);
        return i.origin === s.origin;
      }),
      (this._createCDNWrapper = (t) => {
        const e = `await import("${t}");`;
        return URL.createObjectURL(new Blob([e], { type: "text/javascript" }));
      }),
      (this.fromPort = (t) => {
        if (!t?.port)
          throw new Error("PDFWorker.fromPort - invalid method signature.");
        return this.create(t);
      }));
  }
  constructor({ name: t = null, port: e = null, verbosity: i = b() } = {}) {
    if (((this.name = t), (this.destroyed = !1), (this.verbosity = i), e)) {
      if (is.#pr.has(e))
        throw new Error("Cannot use more than one PDFWorker per port.");
      (is.#pr.set(e, this), this.#gr(e));
    } else this.#mr();
  }
  get promise() {
    return this.#Mn.promise;
  }
  #fr() {
    (this.#Mn.resolve(),
      this.#hr.send("configure", { verbosity: this.verbosity }));
  }
  get port() {
    return this.#sn;
  }
  get messageHandler() {
    return this.#hr;
  }
  #gr(t) {
    ((this.#sn = t),
      (this.#hr = new oe("main", "worker", t)),
      this.#hr.on("ready", () => {}),
      this.#fr());
  }
  #mr() {
    if (is.#ur || is.#br) return void this.#vr();
    let { workerSrc: t } = is;
    try {
      is._isSameOrigin(window.location, t) ||
        (t = is._createCDNWrapper(new URL(t, window.location).href));
      const e = new Worker(t, { type: "module" }),
        i = new oe("main", "worker", e),
        s = () => {
          (n.abort(),
            i.destroy(),
            e.terminate(),
            this.destroyed
              ? this.#Mn.reject(new Error("Worker was destroyed"))
              : this.#vr());
        },
        n = new AbortController();
      (e.addEventListener(
        "error",
        () => {
          this.#cr || s();
        },
        { signal: n.signal },
      ),
        i.on("test", (t) => {
          (n.abort(),
            !this.destroyed && t
              ? ((this.#hr = i), (this.#sn = e), (this.#cr = e), this.#fr())
              : s());
        }),
        i.on("ready", (t) => {
          if ((n.abort(), this.destroyed)) s();
          else
            try {
              r();
            } catch {
              this.#vr();
            }
        }));
      const r = () => {
        const t = new Uint8Array();
        i.send("test", t, [t.buffer]);
      };
      return void r();
    } catch {}
    this.#vr();
  }
  #vr() {
    (is.#ur || (is.#ur = !0),
      is._setupFakeWorkerGlobal
        .then((t) => {
          if (this.destroyed)
            return void this.#Mn.reject(new Error("Worker was destroyed"));
          const e = new ne();
          this.#sn = e;
          const i = "fake" + is.#dr++,
            s = new oe(i + "_worker", i, e);
          (t.setup(s, e), (this.#hr = new oe(i, i + "_worker", e)), this.#fr());
        })
        .catch((t) => {
          this.#Mn.reject(
            new Error(`Setting up fake worker failed: "${t.message}".`),
          );
        }));
  }
  destroy() {
    ((this.destroyed = !0),
      this.#cr?.terminate(),
      (this.#cr = null),
      is.#pr.delete(this.#sn),
      (this.#sn = null),
      this.#hr?.destroy(),
      (this.#hr = null));
  }
  static create(t) {
    const e = this.#pr.get(t?.port);
    if (e) {
      if (e._pendingDestroy)
        throw new Error(
          "PDFWorker.create - the worker is being destroyed.\nPlease remember to await `PDFDocumentLoadingTask.destroy()`-calls.",
        );
      return e;
    }
    return new is(t);
  }
  static get workerSrc() {
    if (mi.workerSrc) return mi.workerSrc;
    throw new Error('No "GlobalWorkerOptions.workerSrc" specified.');
  }
  static get #br() {
    try {
      return globalThis.pdfjsWorker?.WorkerMessageHandler || null;
    } catch {
      return null;
    }
  }
  static get _setupFakeWorkerGlobal() {
    return E(
      this,
      "_setupFakeWorkerGlobal",
      (async () =>
        this.#br
          ? this.#br
          : (await import(this.workerSrc)).WorkerMessageHandler)(),
    );
  }
}
class ss {
  downloadInfoCapability = Promise.withResolvers();
  #yr = null;
  #wr = new Map();
  #Ar = null;
  #xr = new Map();
  #Sr = new Map();
  #Er = new Map();
  #Cr = null;
  #_r = null;
  constructor(t, e, i, s, n, r) {
    ((this.messageHandler = t),
      (this.loadingTask = e),
      (this.#Ar = i),
      (this.commonObjs = new Ki()),
      (this.fontLoader = new qt({
        ownerDocument: s.ownerDocument,
        styleElement: s.styleElement,
      })),
      (this.enableHWA = s.enableHWA),
      (this.loadingParams = s.loadingParams),
      (this._params = s),
      (this.canvasFactory = n.canvasFactory),
      (this.filterFactory = n.filterFactory),
      (this.cMapReaderFactory = n.cMapReaderFactory),
      (this.standardFontDataFactory = n.standardFontDataFactory),
      (this.wasmFactory = n.wasmFactory),
      (this.destroyed = !1),
      (this.destroyCapability = null),
      this.setupMessageHandler(),
      (this.pagesMapper = r),
      this.pagesMapper.addListener(this.#Tr.bind(this)));
  }
  #Tr({ type: t, pageNumbers: e }) {
    if ("copy" === t) {
      this.#_r = new Map();
      for (const t of e)
        this.#_r.set(t, {
          proxy: this.#xr.get(t - 1) || null,
          promise: this.#Sr.get(t - 1) || null,
        });
      return;
    }
    if ("delete" === t)
      for (const r of e) (this.#xr.delete(r - 1), this.#Sr.delete(r - 1));
    const i = new Map(),
      s = new Map(),
      { pagesMapper: n } = this;
    for (let r = 0, a = n.pagesNumber; r < a; r++) {
      const t = n.getPrevPageNumber(r + 1);
      if (t < 0) {
        const { proxy: e, promise: n } = this.#_r?.get(-t) || {};
        (e && i.set(r, e), n && s.set(r, n));
        continue;
      }
      const e = t - 1,
        a = this.#xr.get(e);
      a && i.set(r, a);
      const o = this.#Sr.get(e);
      o && s.set(r, o);
    }
    ((this.#xr = i), (this.#Sr = s));
  }
  #Mr(t, e = null) {
    return this.#wr.getOrInsertComputed(t, () =>
      this.messageHandler.sendWithPromise(t, e),
    );
  }
  #xn({ loaded: t, total: e }) {
    this.loadingTask.onProgress?.({
      loaded: t,
      total: e,
      percent: V(Math.round((t / e) * 100), 0, 100),
    });
  }
  get annotationStorage() {
    return E(this, "annotationStorage", new $t());
  }
  getRenderingIntent(t, e = a.ENABLE, i = null, s = !1, n = !1) {
    let r = 2,
      o = Wt;
    switch (t) {
      case "any":
        r = 1;
        break;
      case "display":
        break;
      case "print":
        r = 4;
    }
    const l = 4 & r && i instanceof Xt ? i : this.annotationStorage;
    switch (e) {
      case a.DISABLE:
        r += 64;
        break;
      case a.ENABLE:
        break;
      case a.ENABLE_FORMS:
        r += 16;
        break;
      case a.ENABLE_STORAGE:
        ((r += 32), (o = l.serializable));
    }
    (s && (r += 128), n && (r += 256));
    const { ids: h, hash: c } = l.modifiedIds;
    return {
      renderingIntent: r,
      cacheKey: [r, o.hash, c].join("_"),
      annotationStorageSerializable: o,
      modifiedIds: h,
    };
  }
  destroy() {
    if (this.destroyCapability) return this.destroyCapability.promise;
    ((this.destroyed = !0),
      (this.destroyCapability = Promise.withResolvers()),
      this.#Cr?.reject(
        new Error("Worker was destroyed during onPassword callback"),
      ));
    const t = [];
    for (const i of this.#xr.values()) t.push(i._destroy());
    (this.#xr.clear(),
      this.#Sr.clear(),
      this.#Er.clear(),
      this.hasOwnProperty("annotationStorage") &&
        this.annotationStorage.resetModified());
    const e = this.messageHandler.sendWithPromise("Terminate", null);
    return (
      t.push(e),
      Promise.all(t).then(() => {
        (this.commonObjs.clear(),
          this.fontLoader.clear(),
          this.#wr.clear(),
          this.filterFactory.destroy(),
          Yi.cleanup(),
          this.#Ar?.cancelAllRequests(new k("Worker was terminated.")),
          this.messageHandler?.destroy(),
          (this.messageHandler = null),
          this.destroyCapability.resolve());
      }, this.destroyCapability.reject),
      this.destroyCapability.promise
    );
  }
  setupMessageHandler() {
    const { messageHandler: t, loadingTask: e } = this;
    (t.on("GetReader", (t, e) => {
      (w(this.#Ar, "GetReader - no `BasePDFStream` instance available."),
        (this.#yr = this.#Ar.getFullReader()),
        (this.#yr.onProgress = (t) => this.#xn(t)),
        (e.onPull = () => {
          this.#yr
            .read()
            .then(function ({ value: t, done: i }) {
              i
                ? e.close()
                : (w(
                    t instanceof ArrayBuffer,
                    "GetReader - expected an ArrayBuffer.",
                  ),
                  e.enqueue(new Uint8Array(t), 1, [t]));
            })
            .catch((t) => {
              e.error(t);
            });
        }),
        (e.onCancel = (t) => {
          (this.#yr.cancel(t),
            e.ready.catch((t) => {
              if (!this.destroyed) throw t;
            }));
        }));
    }),
      t.on("ReaderHeadersReady", async (t) => {
        await this.#yr.headersReady;
        const {
          isStreamingSupported: e,
          isRangeSupported: i,
          contentLength: s,
        } = this.#yr;
        return (
          e && i && (this.#yr.onProgress = null),
          { isStreamingSupported: e, isRangeSupported: i, contentLength: s }
        );
      }),
      t.on("GetRangeReader", (t, e) => {
        w(this.#Ar, "GetRangeReader - no `BasePDFStream` instance available.");
        const i = this.#Ar.getRangeReader(t.begin, t.end);
        i
          ? ((e.onPull = () => {
              i.read()
                .then(function ({ value: t, done: i }) {
                  i
                    ? e.close()
                    : (w(
                        t instanceof ArrayBuffer,
                        "GetRangeReader - expected an ArrayBuffer.",
                      ),
                      e.enqueue(new Uint8Array(t), 1, [t]));
                })
                .catch((t) => {
                  e.error(t);
                });
            }),
            (e.onCancel = (t) => {
              (i.cancel(t),
                e.ready.catch((t) => {
                  if (!this.destroyed) throw t;
                }));
            }))
          : e.close();
      }),
      t.on("GetDoc", ({ pdfInfo: t }) => {
        ((this.pagesMapper.pagesNumber = t.numPages),
          (this._numPages = t.numPages),
          (this._htmlForXfa = t.htmlForXfa),
          delete t.htmlForXfa,
          e._capability.resolve(new ts(t, this)));
      }),
      t.on("DocException", (t) => {
        e._capability.reject(ae(t));
      }),
      t.on("PasswordRequest", (t) => {
        this.#Cr = Promise.withResolvers();
        try {
          if (!e.onPassword) throw ae(t);
          const i = (t) => {
            t instanceof Error
              ? this.#Cr.reject(t)
              : this.#Cr.resolve({ password: t });
          };
          e.onPassword(i, t.code);
        } catch (i) {
          this.#Cr.reject(i);
        }
        return this.#Cr.promise;
      }),
      t.on("DataLoaded", (t) => {
        (this.#xn({ loaded: t.length, total: t.length }),
          this.downloadInfoCapability.resolve(t));
      }),
      t.on("StartRenderPage", (t) => {
        this.destroyed ||
          this.#xr
            .get(t.pageIndex)
            ._startRenderPage(t.transparency, t.cacheKey);
      }),
      t.on("commonobj", ([e, i, s]) => {
        if (this.destroyed) return null;
        if (this.commonObjs.has(e)) return null;
        switch (i) {
          case "Font":
            if ("error" in s) {
              const t = s.error;
              this.commonObjs.resolve(e, t);
              break;
            }
            const n = new Qt(s),
              r =
                this._params.pdfBug && globalThis.FontInspector?.enabled
                  ? (t, e) => globalThis.FontInspector.fontAdded(t, e)
                  : null,
              a = new Kt(n, r, s.extra, s.charProcOperatorList);
            this.fontLoader
              .bind(a)
              .catch(() => t.sendWithPromise("FontFallback", { id: e }))
              .finally(() => {
                (!a.fontExtraProperties && a.data && a.clearData(),
                  this.commonObjs.resolve(e, a));
              });
            break;
          case "CopyLocalImage":
            const { imageRef: o } = s;
            w(o, "The imageRef must be defined.");
            for (const t of this.#xr.values())
              for (const [, i] of t.objs)
                if (i?.ref === o)
                  return i.dataLen
                    ? (this.commonObjs.resolve(e, structuredClone(i)),
                      i.dataLen)
                    : null;
            break;
          case "FontPath":
            this.commonObjs.resolve(e, new te(s));
            break;
          case "Image":
            this.commonObjs.resolve(e, s);
            break;
          case "Pattern":
            const l = new Zt(s);
            this.commonObjs.resolve(e, l.getIR());
            break;
          default:
            throw new Error(`Got unknown common object type ${i}`);
        }
        return null;
      }),
      t.on("obj", ([t, e, i, s]) => {
        if (this.destroyed) return;
        const n = this.#xr.get(e);
        if (!n.objs.has(t))
          if (0 !== n._intentStates.size)
            switch (i) {
              case "Image":
              case "Pattern":
                n.objs.resolve(t, s);
                break;
              default:
                throw new Error(`Got unknown object type ${i}`);
            }
          else s?.bitmap?.close();
      }),
      t.on("DocProgress", (t) => {
        this.destroyed || this.#xn(t);
      }),
      t.on("FetchBinaryData", async (t) => {
        if (this.destroyed) throw new Error("Worker was destroyed.");
        const e = this[t.type];
        if (!e)
          throw new Error(
            `${t.type} not initialized, see the \`useWorkerFetch\` parameter.`,
          );
        return e.fetch(t);
      }));
  }
  getData() {
    return this.messageHandler.sendWithPromise("GetData", null);
  }
  saveDocument() {
    this.annotationStorage.size;
    const { map: t, transfer: e } = this.annotationStorage.serializable;
    return this.messageHandler
      .sendWithPromise(
        "SaveDocument",
        {
          isPureXfa: !!this._htmlForXfa,
          numPages: this._numPages,
          annotationStorage: t,
          filename: this.#yr?.filename ?? null,
        },
        e,
      )
      .finally(() => {
        this.annotationStorage.resetModified();
      });
  }
  extractPages(t) {
    return this.messageHandler.sendWithPromise("ExtractPages", {
      pageInfos: t,
    });
  }
  getPage(t) {
    if (!Number.isInteger(t) || t <= 0 || t > this.pagesMapper.pagesNumber)
      return Promise.reject(new Error("Invalid page request."));
    const e = t - 1,
      i = this.pagesMapper.getPageId(t) - 1,
      s = this.#Sr.get(e);
    if (s) return s;
    const n = this.messageHandler
      .sendWithPromise("GetPage", { pageIndex: i })
      .then((t) => {
        if (this.destroyed) throw new Error("Transport destroyed");
        t.refStr && this.#Er.set(t.refStr, i);
        const s = new es(e, t, this, this.pagesMapper, this._params.pdfBug);
        return (this.#xr.set(e, s), s);
      });
    return (this.#Sr.set(e, n), n);
  }
  async getPageIndex(t) {
    if (!ie(t)) throw new Error("Invalid pageIndex request.");
    const e = await this.messageHandler.sendWithPromise("GetPageIndex", {
        num: t.num,
        gen: t.gen,
      }),
      i = this.pagesMapper.getPageNumber(e + 1);
    if (0 === i) throw new Error("GetPageIndex: page has been removed.");
    return i - 1;
  }
  getAnnotations(t, e) {
    return this.messageHandler.sendWithPromise("GetAnnotations", {
      pageIndex: this.pagesMapper.getPageId(t + 1) - 1,
      intent: e,
    });
  }
  getFieldObjects() {
    return this.#Mr("GetFieldObjects");
  }
  hasJSActions() {
    return this.#Mr("HasJSActions");
  }
  getCalculationOrderIds() {
    return this.messageHandler.sendWithPromise("GetCalculationOrderIds", null);
  }
  getDestinations() {
    return this.messageHandler.sendWithPromise("GetDestinations", null);
  }
  getDestination(t) {
    return "string" != typeof t
      ? Promise.reject(new Error("Invalid destination request."))
      : this.messageHandler.sendWithPromise("GetDestination", { id: t });
  }
  getPageLabels() {
    return this.messageHandler.sendWithPromise("GetPageLabels", null);
  }
  getPageLayout() {
    return this.messageHandler.sendWithPromise("GetPageLayout", null);
  }
  getPageMode() {
    return this.messageHandler.sendWithPromise("GetPageMode", null);
  }
  getViewerPreferences() {
    return this.messageHandler.sendWithPromise("GetViewerPreferences", null);
  }
  getOpenAction() {
    return this.messageHandler.sendWithPromise("GetOpenAction", null);
  }
  getAttachments() {
    return this.messageHandler.sendWithPromise("GetAttachments", null);
  }
  getAnnotationsByType(t, e) {
    return this.messageHandler.sendWithPromise("GetAnnotationsByType", {
      types: t,
      pageIndexesToSkip: e,
    });
  }
  getDocJSActions() {
    return this.#Mr("GetDocJSActions");
  }
  getPageJSActions(t) {
    return this.messageHandler.sendWithPromise("GetPageJSActions", {
      pageIndex: this.pagesMapper.getPageId(t + 1) - 1,
    });
  }
  getStructTree(t) {
    return this.messageHandler.sendWithPromise("GetStructTree", {
      pageIndex: this.pagesMapper.getPageId(t + 1) - 1,
    });
  }
  getOutline() {
    return this.messageHandler.sendWithPromise("GetOutline", null);
  }
  getOptionalContentConfig(t) {
    return this.#Mr("GetOptionalContentConfig").then((e) => new yi(e, t));
  }
  getPermissions() {
    return this.messageHandler.sendWithPromise("GetPermissions", null);
  }
  getMetadata() {
    const t = "GetMetadata";
    return this.#wr.getOrInsertComputed(t, () =>
      this.messageHandler
        .sendWithPromise(t, null)
        .then((t) => ({
          info: t[0],
          metadata: t[1] ? new fi(t[1]) : null,
          contentDispositionFilename: this.#yr?.filename ?? null,
          contentLength: this.#yr?.contentLength ?? null,
          hasStructTree: t[2],
        })),
    );
  }
  getMarkInfo() {
    return this.messageHandler.sendWithPromise("GetMarkInfo", null);
  }
  async startCleanup(t = !1) {
    if (!this.destroyed) {
      await this.messageHandler.sendWithPromise("Cleanup", null);
      for (const t of this.#xr.values())
        if (!t.cleanup())
          throw new Error(
            `startCleanup: Page ${t.pageNumber} is currently rendering.`,
          );
      (this.commonObjs.clear(),
        t || this.fontLoader.clear(),
        this.#wr.clear(),
        this.filterFactory.destroy(!0),
        Yi.cleanup());
    }
  }
  cachedPageNumber(t) {
    if (!ie(t)) return null;
    const e = 0 === t.gen ? `${t.num}R` : `${t.num}R${t.gen}`,
      i = this.#Er.get(e);
    if (i >= 0) {
      const t = this.pagesMapper.getPageNumber(i + 1);
      if (0 !== t) return t;
    }
    return null;
  }
}
class ns {
  _internalRenderTask = null;
  onContinue = null;
  onError = null;
  constructor(t) {
    this._internalRenderTask = t;
  }
  get promise() {
    return this._internalRenderTask.capability.promise;
  }
  cancel(t = 0) {
    this._internalRenderTask.cancel(null, t);
  }
  get separateAnnots() {
    const { separateAnnots: t } = this._internalRenderTask.operatorList;
    if (!t) return !1;
    const { annotationCanvasMap: e } = this._internalRenderTask;
    return t.form || (t.canvas && e?.size > 0);
  }
}
class rs {
  #Dr = null;
  static #Pr = new WeakSet();
  constructor({
    callback: t,
    params: e,
    objs: i,
    commonObjs: s,
    annotationCanvasMap: n,
    operatorList: r,
    pageIndex: a,
    canvasFactory: o,
    filterFactory: l,
    useRequestAnimationFrame: h = !1,
    pdfBug: c = !1,
    pageColors: d = null,
    enableHWA: u = !1,
    operationsFilter: p = null,
  }) {
    ((this.callback = t),
      (this.params = e),
      (this.objs = i),
      (this.commonObjs = s),
      (this.annotationCanvasMap = n),
      (this.operatorListIdx = null),
      (this.operatorList = r),
      (this._pageIndex = a),
      (this.canvasFactory = o),
      (this.filterFactory = l),
      (this._pdfBug = c),
      (this.pageColors = d),
      (this.running = !1),
      (this.graphicsReadyCallback = null),
      (this.graphicsReady = !1),
      (this._useRequestAnimationFrame =
        !0 === h && "undefined" != typeof window),
      (this.cancelled = !1),
      (this.capability = Promise.withResolvers()),
      (this.task = new ns(this)),
      (this._cancelBound = this.cancel.bind(this)),
      (this._continueBound = this._continue.bind(this)),
      (this._scheduleNextBound = this._scheduleNext.bind(this)),
      (this._nextBound = this._next.bind(this)),
      (this._canvas = e.canvas),
      (this._canvasContext = e.canvas ? null : e.canvasContext),
      (this._enableHWA = u),
      (this._dependencyTracker = e.dependencyTracker),
      (this._operationsFilter = p));
  }
  get completed() {
    return this.capability.promise.catch(function () {});
  }
  initializeGraphics({ transparency: t = !1, optionalContentConfig: e }) {
    if (this.cancelled) return;
    if (this._canvas) {
      if (rs.#Pr.has(this._canvas))
        throw new Error(
          "Cannot use the same canvas during multiple render() operations. Use different canvas or ensure previous operations were cancelled or completed.",
        );
      rs.#Pr.add(this._canvas);
    }
    this._pdfBug &&
      globalThis.StepperManager?.enabled &&
      ((this.stepper = globalThis.StepperManager.create(this._pageIndex)),
      this.stepper.init(this.operatorList),
      (this.stepper.nextBreakPoint = this.stepper.getNextBreakPoint()));
    const {
        viewport: i,
        transform: s,
        background: n,
        dependencyTracker: r,
      } = this.params,
      a =
        this._canvasContext ||
        this._canvas.getContext("2d", {
          alpha: !1,
          willReadFrequently: !this._enableHWA,
        });
    ((this.gfx = new gi(
      a,
      this.commonObjs,
      this.objs,
      this.canvasFactory,
      this.filterFactory,
      { optionalContentConfig: e },
      this.annotationCanvasMap,
      this.pageColors,
      r,
    )),
      this.gfx.beginDrawing({
        transform: s,
        viewport: i,
        transparency: t,
        background: n,
      }),
      (this.operatorListIdx = 0),
      (this.graphicsReady = !0),
      this.graphicsReadyCallback?.());
  }
  cancel(t = null, e = 0) {
    ((this.running = !1),
      (this.cancelled = !0),
      this.gfx?.endDrawing(),
      this.#Dr && (window.cancelAnimationFrame(this.#Dr), (this.#Dr = null)),
      rs.#Pr.delete(this._canvas),
      (t ||= new J(`Rendering cancelled, page ${this._pageIndex + 1}`, e)),
      this.callback(t),
      this.task.onError?.(t));
  }
  operatorListChanged() {
    this.graphicsReady
      ? (this.gfx.dependencyTracker?.growOperationsCount(
          this.operatorList.fnArray.length,
        ),
        this.stepper?.updateOperatorList(this.operatorList),
        this.running || this._continue())
      : (this.graphicsReadyCallback ||= this._continueBound);
  }
  _continue() {
    ((this.running = !0),
      this.cancelled ||
        (this.task.onContinue
          ? this.task.onContinue(this._scheduleNextBound)
          : this._scheduleNext()));
  }
  _scheduleNext() {
    this._useRequestAnimationFrame
      ? (this.#Dr = window.requestAnimationFrame(() => {
          ((this.#Dr = null), this._nextBound().catch(this._cancelBound));
        }))
      : Promise.resolve().then(this._nextBound).catch(this._cancelBound);
  }
  async _next() {
    this.cancelled ||
      ((this.operatorListIdx = this.gfx.executeOperatorList(
        this.operatorList,
        this.operatorListIdx,
        this._continueBound,
        this.stepper,
        this._operationsFilter,
      )),
      this.operatorListIdx === this.operatorList.argsArray.length &&
        ((this.running = !1),
        this.operatorList.lastChunk &&
          (this.gfx.endDrawing(),
          rs.#Pr.delete(this._canvas),
          this.callback())));
  }
}
const as = "5.5.207",
  os = "527964698";
class ls {
  #kr = null;
  #Ir = null;
  #Rr;
  #Br = null;
  #Fr = !1;
  #Lr = !1;
  #b = null;
  #Or;
  #Nr = null;
  #D = null;
  static #Ur = null;
  static get _keyboardManager() {
    return E(
      this,
      "_keyboardManager",
      new Rt([
        [["Escape", "mac+Escape"], ls.prototype._hideDropdownFromKeyboard],
        [[" ", "mac+ "], ls.prototype._colorSelectFromKeyboard],
        [
          ["ArrowDown", "ArrowRight", "mac+ArrowDown", "mac+ArrowRight"],
          ls.prototype._moveToNext,
        ],
        [
          ["ArrowUp", "ArrowLeft", "mac+ArrowUp", "mac+ArrowLeft"],
          ls.prototype._moveToPrevious,
        ],
        [["Home", "mac+Home"], ls.prototype._moveToBeginning],
        [["End", "mac+End"], ls.prototype._moveToEnd],
      ]),
    );
  }
  constructor({ editor: t = null, uiManager: e = null }) {
    (t ? ((this.#Lr = !1), (this.#b = t)) : (this.#Lr = !0),
      (this.#D = t?._uiManager || e),
      (this.#Or = this.#D._eventBus),
      (this.#Rr =
        t?.color?.toUpperCase() ||
        this.#D?.highlightColors.values().next().value ||
        "#FFFF98"),
      (ls.#Ur ||= Object.freeze({
        blue: "pdfjs-editor-colorpicker-blue",
        green: "pdfjs-editor-colorpicker-green",
        pink: "pdfjs-editor-colorpicker-pink",
        red: "pdfjs-editor-colorpicker-red",
        yellow: "pdfjs-editor-colorpicker-yellow",
      })));
  }
  renderButton() {
    const t = (this.#kr = document.createElement("button"));
    ((t.className = "colorPicker"),
      (t.tabIndex = "0"),
      t.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-button"),
      (t.ariaHasPopup = "true"),
      this.#b && (t.ariaControls = `${this.#b.id}_colorpicker_dropdown`));
    const e = this.#D._signal;
    (t.addEventListener("click", this.#zr.bind(this), { signal: e }),
      t.addEventListener("keydown", this.#Hr.bind(this), { signal: e }));
    const i = (this.#Ir = document.createElement("span"));
    return (
      (i.className = "swatch"),
      (i.ariaHidden = "true"),
      (i.style.backgroundColor = this.#Rr),
      t.append(i),
      t
    );
  }
  renderMainDropdown() {
    const t = (this.#Br = this.#jr());
    return (
      (t.ariaOrientation = "horizontal"),
      (t.ariaLabelledBy = "highlightColorPickerLabel"),
      t
    );
  }
  #jr() {
    const t = document.createElement("div"),
      e = this.#D._signal;
    (t.addEventListener("contextmenu", nt, { signal: e }),
      (t.className = "dropdown"),
      (t.role = "listbox"),
      (t.ariaMultiSelectable = "false"),
      (t.ariaOrientation = "vertical"),
      t.setAttribute("data-l10n-id", "pdfjs-editor-colorpicker-dropdown"),
      this.#b && (t.id = `${this.#b.id}_colorpicker_dropdown`));
    for (const [i, s] of this.#D.highlightColors) {
      const n = document.createElement("button");
      ((n.tabIndex = "0"),
        (n.role = "option"),
        n.setAttribute("data-color", s),
        (n.title = i),
        n.setAttribute("data-l10n-id", ls.#Ur[i]));
      const r = document.createElement("span");
      (n.append(r),
        (r.className = "swatch"),
        (r.style.backgroundColor = s),
        (n.ariaSelected = s === this.#Rr),
        n.addEventListener("click", this.#Gr.bind(this, s), { signal: e }),
        t.append(n));
    }
    return (
      t.addEventListener("keydown", this.#Hr.bind(this), { signal: e }),
      t
    );
  }
  #Gr(t, e) {
    (e.stopPropagation(),
      this.#Or.dispatch("switchannotationeditorparams", {
        source: this,
        type: h.HIGHLIGHT_COLOR,
        value: t,
      }),
      this.updateColor(t));
  }
  _colorSelectFromKeyboard(t) {
    if (t.target === this.#kr) return void this.#zr(t);
    const e = t.target.getAttribute("data-color");
    e && this.#Gr(e, t);
  }
  _moveToNext(t) {
    this.#Vr
      ? t.target !== this.#kr
        ? t.target.nextSibling?.focus()
        : this.#Br.firstElementChild?.focus()
      : this.#zr(t);
  }
  _moveToPrevious(t) {
    t.target !== this.#Br?.firstElementChild && t.target !== this.#kr
      ? (this.#Vr || this.#zr(t), t.target.previousSibling?.focus())
      : this.#Vr && this._hideDropdownFromKeyboard();
  }
  _moveToBeginning(t) {
    this.#Vr ? this.#Br.firstElementChild?.focus() : this.#zr(t);
  }
  _moveToEnd(t) {
    this.#Vr ? this.#Br.lastElementChild?.focus() : this.#zr(t);
  }
  #Hr(t) {
    ls._keyboardManager.exec(this, t);
  }
  #zr(t) {
    if (this.#Vr) return void this.hideDropdown();
    if (
      ((this.#Fr = 0 === t.detail),
      this.#Nr ||
        ((this.#Nr = new AbortController()),
        window.addEventListener("pointerdown", this.#E.bind(this), {
          signal: this.#D.combinedSignal(this.#Nr),
        })),
      (this.#kr.ariaExpanded = "true"),
      this.#Br)
    )
      return void this.#Br.classList.remove("hidden");
    const e = (this.#Br = this.#jr());
    this.#kr.append(e);
  }
  #E(t) {
    this.#Br?.contains(t.target) || this.hideDropdown();
  }
  hideDropdown() {
    (this.#Br?.classList.add("hidden"),
      (this.#kr.ariaExpanded = "false"),
      this.#Nr?.abort(),
      (this.#Nr = null));
  }
  get #Vr() {
    return this.#Br && !this.#Br.classList.contains("hidden");
  }
  _hideDropdownFromKeyboard() {
    this.#Lr ||
      (this.#Vr
        ? (this.hideDropdown(),
          this.#kr.focus({ preventScroll: !0, focusVisible: this.#Fr }))
        : this.#b?.unselect());
  }
  updateColor(t) {
    if ((this.#Ir && (this.#Ir.style.backgroundColor = t), !this.#Br)) return;
    const e = this.#D.highlightColors.values();
    for (const i of this.#Br.children)
      i.ariaSelected = e.next().value === t.toUpperCase();
  }
  destroy() {
    (this.#kr?.remove(),
      (this.#kr = null),
      (this.#Ir = null),
      this.#Br?.remove(),
      (this.#Br = null));
  }
}
class hs {
  #Wr = null;
  #b = null;
  #D = null;
  static #Ur = null;
  constructor(t) {
    ((this.#b = t),
      (this.#D = t._uiManager),
      (hs.#Ur ||= Object.freeze({
        freetext: "pdfjs-editor-color-picker-free-text-input",
        ink: "pdfjs-editor-color-picker-ink-input",
      })));
  }
  renderButton() {
    if (this.#Wr) return this.#Wr;
    const { editorType: t, colorType: e, color: i } = this.#b,
      s = (this.#Wr = document.createElement("input"));
    return (
      (s.type = "color"),
      (s.value = i || "#000000"),
      (s.className = "basicColorPicker"),
      (s.tabIndex = 0),
      s.setAttribute("data-l10n-id", hs.#Ur[t]),
      s.addEventListener(
        "input",
        () => {
          this.#D.updateParams(e, s.value);
        },
        { signal: this.#D._signal },
      ),
      s
    );
  }
  update(t) {
    this.#Wr && (this.#Wr.value = t);
  }
  destroy() {
    (this.#Wr?.remove(), (this.#Wr = null));
  }
  hideDropdown() {}
}
function cs(t) {
  return Math.floor(255 * Math.max(0, Math.min(1, t)))
    .toString(16)
    .padStart(2, "0");
}
function ds(t) {
  return Math.max(0, Math.min(255, 255 * t));
}
i(531);
class us {
  static CMYK_G([t, e, i, s]) {
    return ["G", 1 - Math.min(1, 0.3 * t + 0.59 * i + 0.11 * e + s)];
  }
  static G_CMYK([t]) {
    return ["CMYK", 0, 0, 0, 1 - t];
  }
  static G_RGB([t]) {
    return ["RGB", t, t, t];
  }
  static G_rgb([t]) {
    return [(t = ds(t)), t, t];
  }
  static G_HTML([t]) {
    const e = cs(t);
    return `#${e}${e}${e}`;
  }
  static RGB_G([t, e, i]) {
    return ["G", 0.3 * t + 0.59 * e + 0.11 * i];
  }
  static RGB_rgb(t) {
    return t.map(ds);
  }
  static RGB_HTML(t) {
    return `#${t.map(cs).join("")}`;
  }
  static T_HTML() {
    return "#00000000";
  }
  static T_rgb() {
    return [null];
  }
  static CMYK_RGB([t, e, i, s]) {
    return [
      "RGB",
      1 - Math.min(1, t + s),
      1 - Math.min(1, i + s),
      1 - Math.min(1, e + s),
    ];
  }
  static CMYK_rgb([t, e, i, s]) {
    return [
      ds(1 - Math.min(1, t + s)),
      ds(1 - Math.min(1, i + s)),
      ds(1 - Math.min(1, e + s)),
    ];
  }
  static CMYK_HTML(t) {
    const e = this.CMYK_RGB(t).slice(1);
    return this.RGB_HTML(e);
  }
  static RGB_CMYK([t, e, i]) {
    const s = 1 - t,
      n = 1 - e,
      r = 1 - i;
    return ["CMYK", s, n, r, Math.min(s, n, r)];
  }
}
class ps {
  create(t, e, i = !1) {
    if (t <= 0 || e <= 0) throw new Error("Invalid SVG dimensions");
    const s = this._createSVG("svg:svg");
    return (
      s.setAttribute("version", "1.1"),
      i ||
        (s.setAttribute("width", `${t}px`), s.setAttribute("height", `${e}px`)),
      s.setAttribute("preserveAspectRatio", "none"),
      s.setAttribute("viewBox", `0 0 ${t} ${e}`),
      s
    );
  }
  createElement(t) {
    if ("string" != typeof t) throw new Error("Invalid SVG element type");
    return this._createSVG(t);
  }
  _createSVG(t) {
    y("Abstract method `_createSVG` called.");
  }
}
class gs extends ps {
  _createSVG(t) {
    return document.createElementNS(X, t);
  }
}
const ms = new WeakSet(),
  fs = 60 * new Date().getTimezoneOffset() * 1e3;
class bs {
  static create(t) {
    switch (t.data.annotationType) {
      case u.LINK:
        return new ws(t);
      case u.TEXT:
        return new As(t);
      case u.WIDGET:
        switch (t.data.fieldType) {
          case "Tx":
            return new Ss(t);
          case "Btn":
            return t.data.radioButton
              ? new _s(t)
              : t.data.checkBox
                ? new Cs(t)
                : new Ts(t);
          case "Ch":
            return new Ms(t);
          case "Sig":
            return new Es(t);
        }
        return new xs(t);
      case u.POPUP:
        return new Ds(t);
      case u.FREETEXT:
        return new ks(t);
      case u.LINE:
        return new Is(t);
      case u.SQUARE:
        return new Rs(t);
      case u.CIRCLE:
        return new Bs(t);
      case u.POLYLINE:
        return new Fs(t);
      case u.CARET:
        return new Os(t);
      case u.INK:
        return new Ns(t);
      case u.POLYGON:
        return new Ls(t);
      case u.HIGHLIGHT:
        return new Us(t);
      case u.UNDERLINE:
        return new zs(t);
      case u.SQUIGGLY:
        return new Hs(t);
      case u.STRIKEOUT:
        return new js(t);
      case u.STAMP:
        return new Gs(t);
      case u.FILEATTACHMENT:
        return new Vs(t);
      default:
        return new vs(t);
    }
  }
}
class vs {
  #$r = null;
  #Xr = !1;
  #qr = null;
  constructor(
    t,
    {
      isRenderable: e = !1,
      ignoreBorder: i = !1,
      createQuadrilaterals: s = !1,
    } = {},
  ) {
    ((this.isRenderable = e),
      (this.data = t.data),
      (this.layer = t.layer),
      (this.linkService = t.linkService),
      (this.downloadManager = t.downloadManager),
      (this.imageResourcesPath = t.imageResourcesPath),
      (this.renderForms = t.renderForms),
      (this.svgFactory = t.svgFactory),
      (this.annotationStorage = t.annotationStorage),
      (this.enableComment = t.enableComment),
      (this.enableScripting = t.enableScripting),
      (this.hasJSActions = t.hasJSActions),
      (this._fieldObjects = t.fieldObjects),
      (this.parent = t.parent),
      (this.hasOwnCommentButton = !1),
      e && (this.contentElement = this.container = this._createContainer(i)),
      s && this._createQuadrilaterals());
  }
  static _hasPopupData({ contentsObj: t, richText: e }) {
    return !(!t?.str && !e?.str);
  }
  get _isEditable() {
    return this.data.isEditable;
  }
  get hasPopupData() {
    return (
      vs._hasPopupData(this.data) || (this.enableComment && !!this.commentText)
    );
  }
  get commentData() {
    const { data: t } = this,
      e = this.annotationStorage?.getEditor(t.id);
    return e ? e.getData() : t;
  }
  get hasCommentButton() {
    return this.enableComment && this.hasPopupElement;
  }
  get commentButtonPosition() {
    const t = this.annotationStorage?.getEditor(this.data.id);
    if (t) return t.commentButtonPositionInPage;
    const { quadPoints: e, inkLists: i, rect: s } = this.data;
    let n = -1 / 0,
      r = -1 / 0;
    if (e?.length >= 8) {
      for (let t = 0; t < e.length; t += 8)
        e[t + 1] > r
          ? ((r = e[t + 1]), (n = e[t + 2]))
          : e[t + 1] === r && (n = Math.max(n, e[t + 2]));
      return [n, r];
    }
    if (i?.length >= 1) {
      for (const t of i)
        for (let e = 0, i = t.length; e < i; e += 2)
          t[e + 1] > r
            ? ((r = t[e + 1]), (n = t[e]))
            : t[e + 1] === r && (n = Math.max(n, t[e]));
      if (n !== 1 / 0) return [n, r];
    }
    return s ? [s[2], s[3]] : null;
  }
  _normalizePoint(t) {
    const {
      page: { view: e },
      viewport: {
        rawDims: { pageWidth: i, pageHeight: s, pageX: n, pageY: r },
      },
    } = this.parent;
    return (
      (t[1] = e[3] - t[1] + e[1]),
      (t[0] = (100 * (t[0] - n)) / i),
      (t[1] = (100 * (t[1] - r)) / s),
      t
    );
  }
  get commentText() {
    const { data: t } = this;
    return (
      this.annotationStorage.getRawValue(`${o}${t.id}`)?.popup?.contents ||
      t.contentsObj?.str ||
      ""
    );
  }
  set commentText(t) {
    const { data: e } = this,
      i = { deleted: !t, contents: t || "" };
    (this.annotationStorage.updateEditor(e.id, { popup: i }) ||
      this.annotationStorage.setValue(`${o}${e.id}`, {
        id: e.id,
        annotationType: e.annotationType,
        page: this.parent.page,
        popup: i,
        popupRef: e.popupRef,
        modificationDate: new Date(),
      }),
      t || this.removePopup());
  }
  removePopup() {
    ((this.#qr?.popup || this.popup)?.remove(), (this.#qr = this.popup = null));
  }
  updateEdited(t) {
    if (!this.container) return;
    t.rect && (this.#$r ||= { rect: this.data.rect.slice(0) });
    const { rect: e, popup: i } = t;
    e && this.#Kr(e);
    let s = this.#qr?.popup || this.popup;
    (!s && i?.text && (this._createPopup(i), (s = this.#qr.popup)),
      s &&
        (s.updateEdited(t),
        i?.deleted && (s.remove(), (this.#qr = null), (this.popup = null))));
  }
  resetEdited() {
    this.#$r &&
      (this.#Kr(this.#$r.rect),
      this.#qr?.popup.resetEdited(),
      (this.#$r = null));
  }
  #Kr(t) {
    const {
      container: { style: e },
      data: { rect: i, rotation: s },
      parent: {
        viewport: {
          rawDims: { pageWidth: n, pageHeight: r, pageX: a, pageY: o },
        },
      },
    } = this;
    (i?.splice(0, 4, ...t),
      (e.left = (100 * (t[0] - a)) / n + "%"),
      (e.top = (100 * (r - t[3] + o)) / r + "%"),
      0 === s
        ? ((e.width = (100 * (t[2] - t[0])) / n + "%"),
          (e.height = (100 * (t[3] - t[1])) / r + "%"))
        : this.setRotation(s));
  }
  _createContainer(t) {
    const {
        data: e,
        parent: { page: i, viewport: s },
      } = this,
      n = document.createElement("section");
    (n.setAttribute("data-annotation-id", e.id),
      this instanceof xs || this instanceof ws || (n.tabIndex = 0));
    const { style: r } = n;
    if (
      ((r.zIndex = this.parent.zIndex),
      (this.parent.zIndex += 2),
      e.alternativeText && (n.title = e.alternativeText),
      e.noRotate && n.classList.add("norotate"),
      !e.rect || this instanceof Ds)
    ) {
      const { rotation: t } = e;
      return (e.hasOwnCanvas || 0 === t || this.setRotation(t, n), n);
    }
    const { width: a, height: o } = this;
    if (!t && e.borderStyle.width > 0) {
      r.borderWidth = `${e.borderStyle.width}px`;
      const t = e.borderStyle.horizontalCornerRadius,
        i = e.borderStyle.verticalCornerRadius;
      if (t > 0 || i > 0) {
        const e = `calc(${t}px * var(--total-scale-factor)) / calc(${i}px * var(--total-scale-factor))`;
        r.borderRadius = e;
      } else if (this instanceof _s) {
        const t = `calc(${a}px * var(--total-scale-factor)) / calc(${o}px * var(--total-scale-factor))`;
        r.borderRadius = t;
      }
      switch (e.borderStyle.style) {
        case 1:
          r.borderStyle = "solid";
          break;
        case 2:
          r.borderStyle = "dashed";
          break;
        case 3:
        case 4:
          break;
        case 5:
          r.borderBottomStyle = "solid";
      }
      const s = e.borderColor || null;
      s
        ? ((this.#Xr = !0),
          (r.borderColor = F.makeHexColor(0 | s[0], 0 | s[1], 0 | s[2])))
        : (r.borderWidth = 0);
    }
    const l = F.normalizeRect([
        e.rect[0],
        i.view[3] - e.rect[1] + i.view[1],
        e.rect[2],
        i.view[3] - e.rect[3] + i.view[1],
      ]),
      { pageWidth: h, pageHeight: c, pageX: d, pageY: u } = s.rawDims;
    ((r.left = (100 * (l[0] - d)) / h + "%"),
      (r.top = (100 * (l[1] - u)) / c + "%"));
    const { rotation: p } = e;
    return (
      e.hasOwnCanvas || 0 === p
        ? ((r.width = (100 * a) / h + "%"), (r.height = (100 * o) / c + "%"))
        : this.setRotation(p, n),
      n
    );
  }
  setRotation(t, e = this.container) {
    if (!this.data.rect) return;
    const { pageWidth: i, pageHeight: s } = this.parent.viewport.rawDims;
    let { width: n, height: r } = this;
    (t % 180 != 0 && ([n, r] = [r, n]),
      (e.style.width = (100 * n) / i + "%"),
      (e.style.height = (100 * r) / s + "%"),
      e.setAttribute("data-main-rotation", (360 - t) % 360));
  }
  get _commonActions() {
    const t = (t, e, i) => {
      const s = i.detail[t],
        n = s[0],
        r = s.slice(1);
      ((i.target.style[e] = us[`${n}_HTML`](r)),
        this.annotationStorage.setValue(this.data.id, {
          [e]: us[`${n}_rgb`](r),
        }));
    };
    return E(this, "_commonActions", {
      display: (t) => {
        const { display: e } = t.detail,
          i = e % 2 == 1;
        ((this.container.style.visibility = i ? "hidden" : "visible"),
          this.annotationStorage.setValue(this.data.id, {
            noView: i,
            noPrint: 1 === e || 2 === e,
          }));
      },
      print: (t) => {
        this.annotationStorage.setValue(this.data.id, {
          noPrint: !t.detail.print,
        });
      },
      hidden: (t) => {
        const { hidden: e } = t.detail;
        ((this.container.style.visibility = e ? "hidden" : "visible"),
          this.annotationStorage.setValue(this.data.id, {
            noPrint: e,
            noView: e,
          }));
      },
      focus: (t) => {
        setTimeout(() => t.target.focus({ preventScroll: !1 }), 0);
      },
      userName: (t) => {
        t.target.title = t.detail.userName;
      },
      readonly: (t) => {
        t.target.disabled = t.detail.readonly;
      },
      required: (t) => {
        this._setRequired(t.target, t.detail.required);
      },
      bgColor: (e) => {
        t("bgColor", "backgroundColor", e);
      },
      fillColor: (e) => {
        t("fillColor", "backgroundColor", e);
      },
      fgColor: (e) => {
        t("fgColor", "color", e);
      },
      textColor: (e) => {
        t("textColor", "color", e);
      },
      borderColor: (e) => {
        t("borderColor", "borderColor", e);
      },
      strokeColor: (e) => {
        t("strokeColor", "borderColor", e);
      },
      rotation: (t) => {
        const e = t.detail.rotation;
        (this.setRotation(e),
          this.annotationStorage.setValue(this.data.id, { rotation: e }));
      },
    });
  }
  _dispatchEventFromSandbox(t, e) {
    const i = this._commonActions;
    for (const s of Object.keys(e.detail)) {
      const n = t[s] || i[s];
      n?.(e);
    }
  }
  _setDefaultPropertiesFromJS(t) {
    if (!this.enableScripting) return;
    const e = this.annotationStorage.getRawValue(this.data.id);
    if (!e) return;
    const i = this._commonActions;
    for (const [s, n] of Object.entries(e)) {
      const r = i[s];
      r && (r({ detail: { [s]: n }, target: t }), delete e[s]);
    }
  }
  _createQuadrilaterals() {
    if (!this.container) return;
    const { quadPoints: t } = this.data;
    if (!t) return;
    const [e, i, s, n] = this.data.rect.map((t) => Math.fround(t));
    if (8 === t.length) {
      const [r, a, o, l] = t.subarray(2, 6);
      if (s === r && n === a && e === o && i === l) return;
    }
    const { style: r } = this.container;
    let a;
    if (this.#Xr) {
      const { borderColor: t, borderWidth: e } = r;
      ((r.borderWidth = 0),
        (a = [
          "url('data:image/svg+xml;utf8,",
          '<svg xmlns="http://www.w3.org/2000/svg"',
          ' preserveAspectRatio="none" viewBox="0 0 1 1">',
          `<g fill="transparent" stroke="${t}" stroke-width="${e}">`,
        ]),
        this.container.classList.add("hasBorder"));
    }
    const o = s - e,
      l = n - i,
      { svgFactory: h } = this,
      c = h.createElement("svg");
    (c.classList.add("quadrilateralsContainer"),
      c.setAttribute("width", 0),
      c.setAttribute("height", 0),
      (c.role = "none"));
    const d = h.createElement("defs");
    c.append(d);
    const u = h.createElement("clipPath"),
      p = `clippath_${this.data.id}`;
    (u.setAttribute("id", p),
      u.setAttribute("clipPathUnits", "objectBoundingBox"),
      d.append(u));
    for (let g = 2, m = t.length; g < m; g += 8) {
      const i = t[g],
        s = t[g + 1],
        r = t[g + 2],
        c = t[g + 3],
        d = h.createElement("rect"),
        p = (r - e) / o,
        m = (n - s) / l,
        f = (i - r) / o,
        b = (s - c) / l;
      (d.setAttribute("x", p),
        d.setAttribute("y", m),
        d.setAttribute("width", f),
        d.setAttribute("height", b),
        u.append(d),
        a?.push(
          `<rect vector-effect="non-scaling-stroke" x="${p}" y="${m}" width="${f}" height="${b}"/>`,
        ));
    }
    (this.#Xr && (a.push("</g></svg>')"), (r.backgroundImage = a.join(""))),
      this.container.append(c),
      (this.container.style.clipPath = `url(#${p})`));
  }
  _createPopup(t = null) {
    const { data: e } = this;
    let i, s;
    (t
      ? ((i = { str: t.text }), (s = t.date))
      : ((i = e.contentsObj), (s = e.modificationDate)),
      (this.#qr = new Ds({
        data: {
          color: e.color,
          titleObj: e.titleObj,
          modificationDate: s,
          contentsObj: i,
          richText: e.richText,
          parentRect: e.rect,
          borderStyle: 0,
          id: `popup_${e.id}`,
          rotation: e.rotation,
          noRotate: !0,
        },
        linkService: this.linkService,
        parent: this.parent,
        elements: [this],
      })));
  }
  get hasPopupElement() {
    return !!(this.#qr || this.popup || this.data.popupRef);
  }
  get extraPopupElement() {
    return this.#qr;
  }
  render() {
    y("Abstract method `AnnotationElement.render` called");
  }
  _getElementsByName(t, e = null) {
    const i = [];
    if (this._fieldObjects) {
      const s = this._fieldObjects[t];
      if (s)
        for (const { page: t, id: n, exportValues: r } of s) {
          if (-1 === t) continue;
          if (n === e) continue;
          const s = "string" == typeof r ? r : null,
            a = document.querySelector(`[data-element-id="${n}"]`);
          !a || ms.has(a)
            ? i.push({ id: n, exportValue: s, domElement: a })
            : v();
        }
      return i;
    }
    for (const s of document.getElementsByName(t)) {
      const { exportValue: t } = s,
        n = s.getAttribute("data-element-id");
      n !== e && ms.has(s) && i.push({ id: n, exportValue: t, domElement: s });
    }
    return i;
  }
  show() {
    (this.container && (this.container.hidden = !1), this.popup?.maybeShow());
  }
  hide() {
    (this.container && (this.container.hidden = !0), this.popup?.forceHide());
  }
  getElementsToTriggerPopup() {
    return this.container;
  }
  addHighlightArea() {
    const t = this.getElementsToTriggerPopup();
    if (Array.isArray(t)) for (const e of t) e.classList.add("highlightArea");
    else t.classList.add("highlightArea");
  }
  _editOnDoubleClick() {
    if (!this._isEditable) return;
    const {
      annotationEditorType: t,
      data: { id: e },
    } = this;
    this.container.addEventListener("dblclick", () => {
      this.linkService.eventBus?.dispatch("switchannotationeditormode", {
        source: this,
        mode: t,
        editId: e,
        mustEnterInEditMode: !0,
      });
    });
  }
  get width() {
    return this.data.rect[2] - this.data.rect[0];
  }
  get height() {
    return this.data.rect[3] - this.data.rect[1];
  }
}
class ys extends vs {
  constructor(t) {
    (super(t, { isRenderable: !0, ignoreBorder: !0 }),
      (this.editor = t.editor));
  }
  render() {
    return ((this.container.className = "editorAnnotation"), this.container);
  }
  createOrUpdatePopup() {
    const { editor: t } = this;
    t.hasComment && this._createPopup(t.comment);
  }
  get hasCommentButton() {
    return this.enableComment && this.editor.hasComment;
  }
  get commentButtonPosition() {
    return this.editor.commentButtonPositionInPage;
  }
  get commentText() {
    return this.editor.comment.text;
  }
  set commentText(t) {
    ((this.editor.comment = t), t || this.removePopup());
  }
  get commentData() {
    return this.editor.getData();
  }
  remove() {
    (this.parent.removeAnnotation(this.data.id),
      this.container.remove(),
      (this.container = null),
      this.removePopup());
  }
}
class ws extends vs {
  constructor(t, e = null) {
    (super(t, {
      isRenderable: !0,
      ignoreBorder: !!e?.ignoreBorder,
      createQuadrilaterals: !0,
    }),
      (this.isTooltipOnly = t.data.isTooltipOnly));
  }
  render() {
    const { data: t, linkService: e } = this,
      i = document.createElement("a");
    i.setAttribute("data-element-id", t.id);
    let s = !1;
    return (
      t.url
        ? (e.addLinkAttributes(i, t.url, t.newWindow), (s = !0))
        : t.action
          ? (this._bindNamedAction(i, t.action, t.overlaidText), (s = !0))
          : t.attachment
            ? (this.#Yr(i, t.attachment, t.overlaidText, t.attachmentDest),
              (s = !0))
            : t.setOCGState
              ? (this.#Jr(i, t.setOCGState, t.overlaidText), (s = !0))
              : t.dest
                ? (this._bindLink(i, t.dest, t.overlaidText), (s = !0))
                : (t.actions &&
                    (t.actions.Action ||
                      t.actions["Mouse Up"] ||
                      t.actions["Mouse Down"]) &&
                    this.enableScripting &&
                    this.hasJSActions &&
                    (this._bindJSAction(i, t), (s = !0)),
                  t.resetForm
                    ? (this._bindResetFormAction(i, t.resetForm), (s = !0))
                    : this.isTooltipOnly &&
                      !s &&
                      (this._bindLink(i, ""), (s = !0))),
      this.container.classList.add("linkAnnotation"),
      s && ((this.contentElement = i), this.container.append(i)),
      this.container
    );
  }
  #Qr() {
    this.container.setAttribute("data-internal-link", "");
  }
  _bindLink(t, e, i = "") {
    ((t.href = this.linkService.getDestinationHash(e)),
      (t.onclick = () => (e && this.linkService.goToDestination(e), !1)),
      (e || "" === e) && this.#Qr(),
      i && (t.title = i));
  }
  _bindNamedAction(t, e, i = "") {
    ((t.href = this.linkService.getAnchorUrl("")),
      (t.onclick = () => (this.linkService.executeNamedAction(e), !1)),
      i && (t.title = i),
      this.#Qr());
  }
  #Yr(t, e, i = "", s = null) {
    ((t.href = this.linkService.getAnchorUrl("")),
      e.description ? (t.title = e.description) : i && (t.title = i),
      (t.onclick = () => (
        this.downloadManager?.openOrDownloadData(e.content, e.filename, s),
        !1
      )),
      this.#Qr());
  }
  #Jr(t, e, i = "") {
    ((t.href = this.linkService.getAnchorUrl("")),
      (t.onclick = () => (this.linkService.executeSetOCGState(e), !1)),
      i && (t.title = i),
      this.#Qr());
  }
  _bindJSAction(t, e) {
    t.href = this.linkService.getAnchorUrl("");
    const i = new Map([
      ["Action", "onclick"],
      ["Mouse Up", "onmouseup"],
      ["Mouse Down", "onmousedown"],
    ]);
    for (const s of Object.keys(e.actions)) {
      const n = i.get(s);
      n &&
        (t[n] = () => (
          this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
            source: this,
            detail: { id: e.id, name: s },
          }),
          !1
        ));
    }
    (e.overlaidText && (t.title = e.overlaidText),
      t.onclick || (t.onclick = () => !1),
      this.#Qr());
  }
  _bindResetFormAction(t, e) {
    const i = t.onclick;
    (i || (t.href = this.linkService.getAnchorUrl("")),
      this.#Qr(),
      this._fieldObjects
        ? (t.onclick = () => {
            i?.();
            const { fields: t, refs: s, include: n } = e,
              r = [];
            if (0 !== t.length || 0 !== s.length) {
              const e = new Set(s);
              for (const i of t) {
                const t = this._fieldObjects[i] || [];
                for (const { id: i } of t) e.add(i);
              }
              for (const t of Object.values(this._fieldObjects))
                for (const i of t) e.has(i.id) === n && r.push(i);
            } else
              for (const e of Object.values(this._fieldObjects)) r.push(...e);
            const a = this.annotationStorage,
              o = [];
            for (const e of r) {
              const { id: t } = e;
              switch ((o.push(t), e.type)) {
                case "text": {
                  const i = e.defaultValue || "";
                  a.setValue(t, { value: i });
                  break;
                }
                case "checkbox":
                case "radiobutton": {
                  const i = e.defaultValue === e.exportValues;
                  a.setValue(t, { value: i });
                  break;
                }
                case "combobox":
                case "listbox": {
                  const i = e.defaultValue || "";
                  a.setValue(t, { value: i });
                  break;
                }
                default:
                  continue;
              }
              const i = document.querySelector(`[data-element-id="${t}"]`);
              i && (ms.has(i) ? i.dispatchEvent(new Event("resetform")) : v());
            }
            return (
              this.enableScripting &&
                this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: { id: "app", ids: o, name: "ResetForm" },
                }),
              !1
            );
          })
        : i || (t.onclick = () => !1));
  }
}
class As extends vs {
  constructor(t) {
    super(t, { isRenderable: !0 });
  }
  render() {
    this.container.classList.add("textAnnotation");
    const t = document.createElement("img");
    return (
      (t.src =
        this.imageResourcesPath +
        "annotation-" +
        this.data.name.toLowerCase() +
        ".svg"),
      t.setAttribute("data-l10n-id", "pdfjs-text-annotation-type"),
      t.setAttribute(
        "data-l10n-args",
        JSON.stringify({ type: this.data.name }),
      ),
      !this.data.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container.append(t),
      this.container
    );
  }
}
class xs extends vs {
  render() {
    return this.container;
  }
  showElementAndHideCanvas(t) {
    this.data.hasOwnCanvas &&
      ("CANVAS" === t.previousSibling?.nodeName &&
        (t.previousSibling.hidden = !0),
      (t.hidden = !1));
  }
  _getKeyModifier(t) {
    return R.platform.isMac ? t.metaKey : t.ctrlKey;
  }
  _setEventListener(t, e, i, s, n) {
    i.includes("mouse")
      ? t.addEventListener(i, (t) => {
          this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
            source: this,
            detail: {
              id: this.data.id,
              name: s,
              value: n(t),
              shift: t.shiftKey,
              modifier: this._getKeyModifier(t),
            },
          });
        })
      : t.addEventListener(i, (t) => {
          if ("blur" === i) {
            if (!e.focused || !t.relatedTarget) return;
            e.focused = !1;
          } else if ("focus" === i) {
            if (e.focused) return;
            e.focused = !0;
          }
          n &&
            this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
              source: this,
              detail: { id: this.data.id, name: s, value: n(t) },
            });
        });
  }
  _setEventListeners(t, e, i, s) {
    for (const [n, r] of i)
      ("Action" === r || this.data.actions?.[r]) &&
        (("Focus" !== r && "Blur" !== r) || (e ||= { focused: !1 }),
        this._setEventListener(t, e, n, r, s),
        "Focus" !== r || this.data.actions?.Blur
          ? "Blur" !== r ||
            this.data.actions?.Focus ||
            this._setEventListener(t, e, "focus", "Focus", null)
          : this._setEventListener(t, e, "blur", "Blur", null));
  }
  _setBackgroundColor(t) {
    const e = this.data.backgroundColor || null;
    t.style.backgroundColor =
      null === e ? "transparent" : F.makeHexColor(e[0], e[1], e[2]);
  }
  _setTextStyle(t) {
    const { fontColor: e } = this.data.defaultAppearanceData,
      i = this.data.defaultAppearanceData.fontSize || 9,
      s = t.style;
    let n;
    const a = (t) => Math.round(10 * t) / 10;
    if (this.data.multiLine) {
      const t = Math.abs(this.data.rect[3] - this.data.rect[1] - 2),
        e = t / (Math.round(t / (r * i)) || 1);
      n = Math.min(i, a(e / r));
    } else {
      const t = Math.abs(this.data.rect[3] - this.data.rect[1] - 2);
      n = Math.min(i, a(t / r));
    }
    ((s.fontSize = `calc(${n}px * var(--total-scale-factor))`),
      (s.color = F.makeHexColor(e[0], e[1], e[2])),
      null !== this.data.textAlignment &&
        (s.textAlign = ["left", "center", "right"][this.data.textAlignment]));
  }
  _setRequired(t, e) {
    (e ? t.setAttribute("required", !0) : t.removeAttribute("required"),
      t.setAttribute("aria-required", e));
  }
}
class Ss extends xs {
  constructor(t) {
    super(t, {
      isRenderable:
        t.renderForms ||
        t.data.hasOwnCanvas ||
        (!t.data.hasAppearance && !!t.data.fieldValue),
    });
  }
  setPropertyOnSiblings(t, e, i, s) {
    const n = this.annotationStorage;
    for (const r of this._getElementsByName(t.name, t.id))
      (r.domElement && (r.domElement[e] = i), n.setValue(r.id, { [s]: i }));
  }
  render() {
    const t = this.annotationStorage,
      e = this.data.id;
    this.container.classList.add("textWidgetAnnotation");
    let i = null;
    if (this.renderForms) {
      const s = t.getValue(e, { value: this.data.fieldValue });
      let n = s.value || "";
      const r = t.getValue(e, { charLimit: this.data.maxLen }).charLimit;
      r && n.length > r && (n = n.slice(0, r));
      let a = s.formattedValue || this.data.textContent?.join("\n") || null;
      a && this.data.comb && (a = a.replaceAll(/\s+/g, ""));
      const o = {
        userValue: n,
        formattedValue: a,
        lastCommittedValue: null,
        commitKey: 1,
        focused: !1,
      };
      (this.data.multiLine
        ? ((i = document.createElement("textarea")),
          (i.textContent = a ?? n),
          this.data.doNotScroll && (i.style.overflowY = "hidden"))
        : ((i = document.createElement("input")),
          (i.type = this.data.password ? "password" : "text"),
          i.setAttribute("value", a ?? n),
          this.data.doNotScroll && (i.style.overflowX = "hidden")),
        this.data.hasOwnCanvas && (i.hidden = !0),
        ms.add(i),
        (this.contentElement = i),
        i.setAttribute("data-element-id", e),
        (i.disabled = this.data.readOnly),
        (i.name = this.data.fieldName),
        (i.tabIndex = 0));
      const { datetimeFormat: l, datetimeType: h, timeStep: c } = this.data,
        d = !!h && this.enableScripting;
      (l && (i.title = l),
        this._setRequired(i, this.data.required),
        r && (i.maxLength = r),
        i.addEventListener("input", (s) => {
          (t.setValue(e, { value: s.target.value }),
            this.setPropertyOnSiblings(i, "value", s.target.value, "value"),
            (o.formattedValue = null));
        }),
        i.addEventListener("resetform", (t) => {
          const e = this.data.defaultFieldValue ?? "";
          ((i.value = o.userValue = e), (o.formattedValue = null));
        }));
      let u = (t) => {
        const { formattedValue: e } = o;
        (null != e && (t.target.value = e), (t.target.scrollLeft = 0));
      };
      if (this.enableScripting && this.hasJSActions) {
        (i.addEventListener("focus", (t) => {
          if (o.focused) return;
          const { target: e } = t;
          if ((d && ((e.type = h), c && (e.step = c)), o.userValue)) {
            const t = o.userValue;
            if (d)
              if ("time" === h) {
                const i = new Date(t),
                  s = [i.getHours(), i.getMinutes(), i.getSeconds()];
                e.value = s.map((t) => t.toString().padStart(2, "0")).join(":");
              } else
                e.value = new Date(t - fs)
                  .toISOString()
                  .split("date" === h ? "T" : ".", 1)[0];
            else e.value = t;
          }
          ((o.lastCommittedValue = e.value),
            (o.commitKey = 1),
            this.data.actions?.Focus || (o.focused = !0));
        }),
          i.addEventListener("updatefromsandbox", (i) => {
            this.showElementAndHideCanvas(i.target);
            const s = {
              value(i) {
                ((o.userValue = i.detail.value ?? ""),
                  d || t.setValue(e, { value: o.userValue.toString() }),
                  (i.target.value = o.userValue));
              },
              formattedValue(i) {
                const { formattedValue: s } = i.detail;
                ((o.formattedValue = s),
                  null != s &&
                    i.target !== document.activeElement &&
                    (i.target.value = s));
                const n = { formattedValue: s };
                (d && (n.value = s), t.setValue(e, n));
              },
              selRange(t) {
                t.target.setSelectionRange(...t.detail.selRange);
              },
              charLimit: (i) => {
                const { charLimit: s } = i.detail,
                  { target: n } = i;
                if (0 === s) return void n.removeAttribute("maxLength");
                n.setAttribute("maxLength", s);
                let r = o.userValue;
                !r ||
                  r.length <= s ||
                  ((r = r.slice(0, s)),
                  (n.value = o.userValue = r),
                  t.setValue(e, { value: r }),
                  this.linkService.eventBus?.dispatch(
                    "dispatcheventinsandbox",
                    {
                      source: this,
                      detail: {
                        id: e,
                        name: "Keystroke",
                        value: r,
                        willCommit: !0,
                        commitKey: 1,
                        selStart: n.selectionStart,
                        selEnd: n.selectionEnd,
                      },
                    },
                  ));
              },
            };
            this._dispatchEventFromSandbox(s, i);
          }),
          i.addEventListener("keydown", (t) => {
            o.commitKey = 1;
            let i = -1;
            if (
              ("Escape" === t.key
                ? (i = 0)
                : "Enter" !== t.key || this.data.multiLine
                  ? "Tab" === t.key && (o.commitKey = 3)
                  : (i = 2),
              -1 === i)
            )
              return;
            const { value: s } = t.target;
            o.lastCommittedValue !== s &&
              ((o.lastCommittedValue = s),
              (o.userValue = s),
              this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                source: this,
                detail: {
                  id: e,
                  name: "Keystroke",
                  value: s,
                  willCommit: !0,
                  commitKey: i,
                  selStart: t.target.selectionStart,
                  selEnd: t.target.selectionEnd,
                },
              }));
          }));
        const s = u;
        ((u = null),
          i.addEventListener("blur", (t) => {
            if (!o.focused || !t.relatedTarget) return;
            this.data.actions?.Blur || (o.focused = !1);
            const { target: i } = t;
            let { value: n } = i;
            if (d) {
              if (n && "time" === h) {
                const t = n.split(":").map((t) => parseInt(t, 10));
                ((n = new Date(2e3, 0, 1, t[0], t[1], t[2] || 0).valueOf()),
                  (i.step = ""));
              } else
                (n.includes("T") || (n = `${n}T00:00`),
                  (n = new Date(n).valueOf()));
              i.type = "text";
            }
            ((o.userValue = n),
              o.lastCommittedValue !== n &&
                this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: {
                    id: e,
                    name: "Keystroke",
                    value: n,
                    willCommit: !0,
                    commitKey: o.commitKey,
                    selStart: t.target.selectionStart,
                    selEnd: t.target.selectionEnd,
                  },
                }),
              s(t));
          }),
          this.data.actions?.Keystroke &&
            i.addEventListener("beforeinput", (t) => {
              o.lastCommittedValue = null;
              const { data: i, target: s } = t,
                { value: n, selectionStart: r, selectionEnd: a } = s;
              let l = r,
                h = a;
              switch (t.inputType) {
                case "deleteWordBackward": {
                  const t = n.substring(0, r).match(/\w*[^\w]*$/);
                  t && (l -= t[0].length);
                  break;
                }
                case "deleteWordForward": {
                  const t = n.substring(r).match(/^[^\w]*\w*/);
                  t && (h += t[0].length);
                  break;
                }
                case "deleteContentBackward":
                  r === a && (l -= 1);
                  break;
                case "deleteContentForward":
                  r === a && (h += 1);
              }
              (t.preventDefault(),
                this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                  source: this,
                  detail: {
                    id: e,
                    name: "Keystroke",
                    value: n,
                    change: i || "",
                    willCommit: !1,
                    selStart: l,
                    selEnd: h,
                  },
                }));
            }),
          this._setEventListeners(
            i,
            o,
            [
              ["focus", "Focus"],
              ["blur", "Blur"],
              ["mousedown", "Mouse Down"],
              ["mouseenter", "Mouse Enter"],
              ["mouseleave", "Mouse Exit"],
              ["mouseup", "Mouse Up"],
            ],
            (t) => t.target.value,
          ));
      }
      if ((u && i.addEventListener("blur", u), this.data.comb)) {
        const t = (this.data.rect[2] - this.data.rect[0]) / r;
        (i.classList.add("comb"),
          (i.style.letterSpacing = `calc(${t}px * var(--total-scale-factor) - 1ch)`));
      }
    } else
      ((i = document.createElement("div")),
        (i.textContent = this.data.fieldValue),
        (i.style.verticalAlign = "middle"),
        (i.style.display = "table-cell"),
        this.data.hasOwnCanvas && (i.hidden = !0));
    return (
      this._setTextStyle(i),
      this._setBackgroundColor(i),
      this._setDefaultPropertiesFromJS(i),
      this.container.append(i),
      this.container
    );
  }
}
class Es extends xs {
  constructor(t) {
    super(t, { isRenderable: !!t.data.hasOwnCanvas });
  }
}
class Cs extends xs {
  constructor(t) {
    super(t, { isRenderable: t.renderForms });
  }
  render() {
    const t = this.annotationStorage,
      e = this.data,
      i = e.id;
    let s = t.getValue(i, { value: e.exportValue === e.fieldValue }).value;
    ("string" == typeof s && ((s = "Off" !== s), t.setValue(i, { value: s })),
      this.container.classList.add("buttonWidgetAnnotation", "checkBox"));
    const n = document.createElement("input");
    return (
      ms.add(n),
      n.setAttribute("data-element-id", i),
      (n.disabled = e.readOnly),
      this._setRequired(n, this.data.required),
      (n.type = "checkbox"),
      (n.name = e.fieldName),
      s && n.setAttribute("checked", !0),
      n.setAttribute("exportValue", e.exportValue),
      (n.tabIndex = 0),
      n.addEventListener("change", (s) => {
        const { name: n, checked: r } = s.target;
        for (const a of this._getElementsByName(n, i)) {
          const i = r && a.exportValue === e.exportValue;
          (a.domElement && (a.domElement.checked = i),
            t.setValue(a.id, { value: i }));
        }
        t.setValue(i, { value: r });
      }),
      n.addEventListener("resetform", (t) => {
        const i = e.defaultFieldValue || "Off";
        t.target.checked = i === e.exportValue;
      }),
      this.enableScripting &&
        this.hasJSActions &&
        (n.addEventListener("updatefromsandbox", (e) => {
          const s = {
            value(e) {
              ((e.target.checked = "Off" !== e.detail.value),
                t.setValue(i, { value: e.target.checked }));
            },
          };
          this._dispatchEventFromSandbox(s, e);
        }),
        this._setEventListeners(
          n,
          null,
          [
            ["change", "Validate"],
            ["change", "Action"],
            ["focus", "Focus"],
            ["blur", "Blur"],
            ["mousedown", "Mouse Down"],
            ["mouseenter", "Mouse Enter"],
            ["mouseleave", "Mouse Exit"],
            ["mouseup", "Mouse Up"],
          ],
          (t) => t.target.checked,
        )),
      this._setBackgroundColor(n),
      this._setDefaultPropertiesFromJS(n),
      this.container.append(n),
      this.container
    );
  }
}
class _s extends xs {
  constructor(t) {
    super(t, { isRenderable: t.renderForms });
  }
  render() {
    this.container.classList.add("buttonWidgetAnnotation", "radioButton");
    const t = this.annotationStorage,
      e = this.data,
      i = e.id;
    let s = t.getValue(i, { value: e.fieldValue === e.buttonValue }).value;
    if (
      ("string" == typeof s &&
        ((s = s !== e.buttonValue), t.setValue(i, { value: s })),
      s)
    )
      for (const r of this._getElementsByName(e.fieldName, i))
        t.setValue(r.id, { value: !1 });
    const n = document.createElement("input");
    if (
      (ms.add(n),
      n.setAttribute("data-element-id", i),
      (n.disabled = e.readOnly),
      this._setRequired(n, this.data.required),
      (n.type = "radio"),
      (n.name = e.fieldName),
      s && n.setAttribute("checked", !0),
      (n.tabIndex = 0),
      n.addEventListener("change", (e) => {
        const { name: s, checked: n } = e.target;
        for (const r of this._getElementsByName(s, i))
          t.setValue(r.id, { value: !1 });
        t.setValue(i, { value: n });
      }),
      n.addEventListener("resetform", (t) => {
        const i = e.defaultFieldValue;
        t.target.checked = null != i && i === e.buttonValue;
      }),
      this.enableScripting && this.hasJSActions)
    ) {
      const s = e.buttonValue;
      (n.addEventListener("updatefromsandbox", (e) => {
        const n = {
          value: (e) => {
            const n = s === e.detail.value;
            for (const s of this._getElementsByName(e.target.name)) {
              const e = n && s.id === i;
              (s.domElement && (s.domElement.checked = e),
                t.setValue(s.id, { value: e }));
            }
          },
        };
        this._dispatchEventFromSandbox(n, e);
      }),
        this._setEventListeners(
          n,
          null,
          [
            ["change", "Validate"],
            ["change", "Action"],
            ["focus", "Focus"],
            ["blur", "Blur"],
            ["mousedown", "Mouse Down"],
            ["mouseenter", "Mouse Enter"],
            ["mouseleave", "Mouse Exit"],
            ["mouseup", "Mouse Up"],
          ],
          (t) => t.target.checked,
        ));
    }
    return (
      this._setBackgroundColor(n),
      this._setDefaultPropertiesFromJS(n),
      this.container.append(n),
      this.container
    );
  }
}
class Ts extends ws {
  constructor(t) {
    super(t, { ignoreBorder: t.data.hasAppearance });
  }
  render() {
    const t = super.render();
    t.classList.add("buttonWidgetAnnotation", "pushButton");
    const e = t.lastChild;
    return (
      this.enableScripting &&
        this.hasJSActions &&
        e &&
        (this._setDefaultPropertiesFromJS(e),
        e.addEventListener("updatefromsandbox", (t) => {
          this._dispatchEventFromSandbox({}, t);
        })),
      t
    );
  }
}
class Ms extends xs {
  constructor(t) {
    super(t, { isRenderable: t.renderForms });
  }
  render() {
    this.container.classList.add("choiceWidgetAnnotation");
    const t = this.annotationStorage,
      e = this.data.id,
      i = t.getValue(e, { value: this.data.fieldValue }),
      s = document.createElement("select");
    (ms.add(s),
      s.setAttribute("data-element-id", e),
      (s.disabled = this.data.readOnly),
      this._setRequired(s, this.data.required),
      (s.name = this.data.fieldName),
      (s.tabIndex = 0));
    let n = this.data.combo && this.data.options.length > 0;
    (this.data.combo ||
      ((s.size = this.data.options.length),
      this.data.multiSelect && (s.multiple = !0)),
      s.addEventListener("resetform", (t) => {
        const e = this.data.defaultFieldValue;
        for (const i of s.options) i.selected = i.value === e;
      }));
    for (const h of this.data.options) {
      const t = document.createElement("option");
      ((t.textContent = h.displayValue),
        (t.value = h.exportValue),
        i.value.includes(h.exportValue) &&
          (t.setAttribute("selected", !0), (n = !1)),
        s.append(t));
    }
    let r = null;
    if (n) {
      const t = document.createElement("option");
      ((t.value = " "),
        t.setAttribute("hidden", !0),
        t.setAttribute("selected", !0),
        s.prepend(t),
        (r = () => {
          (t.remove(), s.removeEventListener("input", r), (r = null));
        }),
        s.addEventListener("input", r));
    }
    const a = (t) => {
      const e = t ? "value" : "textContent",
        { options: i, multiple: n } = s;
      return n
        ? Array.prototype.filter.call(i, (t) => t.selected).map((t) => t[e])
        : -1 === i.selectedIndex
          ? null
          : i[i.selectedIndex][e];
    };
    let o = a(!1);
    const l = (t) => {
      const e = t.target.options;
      return Array.prototype.map.call(e, (t) => ({
        displayValue: t.textContent,
        exportValue: t.value,
      }));
    };
    return (
      this.enableScripting && this.hasJSActions
        ? (s.addEventListener("updatefromsandbox", (i) => {
            const n = {
              value(i) {
                r?.();
                const n = i.detail.value,
                  l = new Set(Array.isArray(n) ? n : [n]);
                for (const t of s.options) t.selected = l.has(t.value);
                (t.setValue(e, { value: a(!0) }), (o = a(!1)));
              },
              multipleSelection(t) {
                s.multiple = !0;
              },
              remove(i) {
                const n = s.options,
                  r = i.detail.remove;
                ((n[r].selected = !1),
                  s.remove(r),
                  n.length > 0 &&
                    -1 ===
                      Array.prototype.findIndex.call(n, (t) => t.selected) &&
                    (n[0].selected = !0),
                  t.setValue(e, { value: a(!0), items: l(i) }),
                  (o = a(!1)));
              },
              clear(i) {
                for (; 0 !== s.length; ) s.remove(0);
                (t.setValue(e, { value: null, items: [] }), (o = a(!1)));
              },
              insert(i) {
                const {
                    index: n,
                    displayValue: r,
                    exportValue: h,
                  } = i.detail.insert,
                  c = s.children[n],
                  d = document.createElement("option");
                ((d.textContent = r),
                  (d.value = h),
                  c ? c.before(d) : s.append(d),
                  t.setValue(e, { value: a(!0), items: l(i) }),
                  (o = a(!1)));
              },
              items(i) {
                const { items: n } = i.detail;
                for (; 0 !== s.length; ) s.remove(0);
                for (const t of n) {
                  const { displayValue: e, exportValue: i } = t,
                    n = document.createElement("option");
                  ((n.textContent = e), (n.value = i), s.append(n));
                }
                (s.options.length > 0 && (s.options[0].selected = !0),
                  t.setValue(e, { value: a(!0), items: l(i) }),
                  (o = a(!1)));
              },
              indices(i) {
                const s = new Set(i.detail.indices);
                for (const t of i.target.options) t.selected = s.has(t.index);
                (t.setValue(e, { value: a(!0) }), (o = a(!1)));
              },
              editable(t) {
                t.target.disabled = !t.detail.editable;
              },
            };
            this._dispatchEventFromSandbox(n, i);
          }),
          s.addEventListener("input", (i) => {
            const s = a(!0),
              n = a(!1);
            (t.setValue(e, { value: s }),
              i.preventDefault(),
              this.linkService.eventBus?.dispatch("dispatcheventinsandbox", {
                source: this,
                detail: {
                  id: e,
                  name: "Keystroke",
                  value: o,
                  change: n,
                  changeEx: s,
                  willCommit: !1,
                  commitKey: 1,
                  keyDown: !1,
                },
              }));
          }),
          this._setEventListeners(
            s,
            null,
            [
              ["focus", "Focus"],
              ["blur", "Blur"],
              ["mousedown", "Mouse Down"],
              ["mouseenter", "Mouse Enter"],
              ["mouseleave", "Mouse Exit"],
              ["mouseup", "Mouse Up"],
              ["input", "Action"],
              ["input", "Validate"],
            ],
            (t) => t.target.value,
          ))
        : s.addEventListener("input", function (i) {
            t.setValue(e, { value: a(!0) });
          }),
      this.data.combo && this._setTextStyle(s),
      this._setBackgroundColor(s),
      this._setDefaultPropertiesFromJS(s),
      this.container.append(s),
      this.container
    );
  }
}
class Ds extends vs {
  constructor(t) {
    const { data: e, elements: i, parent: s } = t,
      n = !!s._commentManager;
    if (
      (super(t, { isRenderable: !n && vs._hasPopupData(e) }),
      (this.elements = i),
      n && vs._hasPopupData(e))
    ) {
      const t = (this.popup = this.#Zr());
      for (const e of i) e.popup = t;
    } else this.popup = null;
  }
  #Zr() {
    return new Ps({
      container: this.container,
      color: this.data.color,
      titleObj: this.data.titleObj,
      modificationDate: this.data.modificationDate || this.data.creationDate,
      contentsObj: this.data.contentsObj,
      richText: this.data.richText,
      rect: this.data.rect,
      parentRect: this.data.parentRect || null,
      parent: this.parent,
      elements: this.elements,
      open: this.data.open,
      commentManager: this.parent._commentManager,
    });
  }
  render() {
    const { container: t } = this;
    (t.classList.add("popupAnnotation"), (t.role = "comment"));
    const e = (this.popup = this.#Zr()),
      i = [];
    for (const s of this.elements)
      ((s.popup = e),
        (s.container.ariaHasPopup = "dialog"),
        i.push(s.data.id),
        s.addHighlightArea());
    return (
      this.container.setAttribute(
        "aria-controls",
        i.map((t) => `${z}${t}`).join(","),
      ),
      this.container
    );
  }
}
class Ps {
  #et = null;
  #ta = this.#Hr.bind(this);
  #ea = this.#ia.bind(this);
  #sa = this.#na.bind(this);
  #ra = this.#aa.bind(this);
  #oa = null;
  #Ot = null;
  #la = null;
  #ha = null;
  #ca = null;
  #da = null;
  #ua = null;
  #pa = !1;
  #ga = null;
  #ma = null;
  #V = null;
  #fa = null;
  #ba = null;
  #Pe = null;
  #va = null;
  #_e = null;
  #ya = null;
  #$r = null;
  #wa = !1;
  #Aa = null;
  #xa = null;
  constructor({
    container: t,
    color: e,
    elements: i,
    titleObj: s,
    modificationDate: n,
    contentsObj: r,
    richText: a,
    parent: o,
    rect: l,
    parentRect: h,
    open: c,
    commentManager: d = null,
  }) {
    ((this.#Ot = t),
      (this.#ya = s),
      (this.#la = r),
      (this.#_e = a),
      (this.#da = o),
      (this.#oa = e),
      (this.#va = l),
      (this.#ua = h),
      (this.#ca = i),
      (this.#et = d),
      (this.#Aa = i[0]),
      (this.#ha = at.toDateObject(n)),
      (this.trigger = i.flatMap((t) => t.getElementsToTriggerPopup())),
      d || (this.#Sa(), (this.#Ot.hidden = !0), c && this.#aa()));
  }
  #Sa() {
    if (this.#ma) return;
    this.#ma = new AbortController();
    const { signal: t } = this.#ma;
    for (const e of this.trigger)
      (e.addEventListener("click", this.#ra, { signal: t }),
        e.addEventListener("pointerenter", this.#sa, { signal: t }),
        e.addEventListener("pointerleave", this.#ea, { signal: t }),
        e.classList.add("popupTriggerArea"));
    for (const e of this.#ca)
      e.container?.addEventListener("keydown", this.#ta, { signal: t });
  }
  #Ea() {
    const t = this.#ca.find((t) => t.hasCommentButton);
    t && (this.#ba = t._normalizePoint(t.commentButtonPosition));
  }
  renderCommentButton() {
    if (this.#fa)
      return void (this.#fa.parentNode || this.#Aa.container.after(this.#fa));
    if ((this.#ba || this.#Ea(), !this.#ba)) return;
    const { signal: t } = (this.#ma = new AbortController()),
      e = this.#Aa.hasOwnCommentButton,
      i = () => {
        this.#et.toggleCommentPopup(this, !0, void 0, !e);
      },
      s = () => {
        this.#et.toggleCommentPopup(this, !1, !0, !e);
      },
      n = () => {
        this.#et.toggleCommentPopup(this, !1, !1);
      };
    if (e) {
      this.#fa = this.#Aa.container;
      for (const e of this.trigger)
        ((e.ariaHasPopup = "dialog"),
          (e.ariaControls = "commentPopup"),
          e.addEventListener("keydown", this.#ta, { signal: t }),
          e.addEventListener("click", i, { signal: t }),
          e.addEventListener("pointerenter", s, { signal: t }),
          e.addEventListener("pointerleave", n, { signal: t }),
          e.classList.add("popupTriggerArea"));
    } else {
      const e = (this.#fa = document.createElement("button"));
      e.className = "annotationCommentButton";
      const r = this.#Aa.container;
      ((e.style.zIndex = r.style.zIndex + 1),
        (e.tabIndex = 0),
        (e.ariaHasPopup = "dialog"),
        (e.ariaControls = "commentPopup"),
        e.setAttribute("data-l10n-id", "pdfjs-show-comment-button"),
        this.#Ca(),
        this.#_a(),
        e.addEventListener("keydown", this.#ta, { signal: t }),
        e.addEventListener("click", i, { signal: t }),
        e.addEventListener("pointerenter", s, { signal: t }),
        e.addEventListener("pointerleave", n, { signal: t }),
        r.after(e));
    }
  }
  #_a() {
    if (this.#Aa.extraPopupElement && !this.#Aa.editor) return;
    this.#fa || this.renderCommentButton();
    const [t, e] = this.#ba,
      { style: i } = this.#fa;
    ((i.left = `calc(${t}%)`),
      (i.top = `calc(${e}% - var(--comment-button-dim))`));
  }
  #Ca() {
    this.#Aa.extraPopupElement ||
      (this.#fa || this.renderCommentButton(),
      (this.#fa.style.backgroundColor = this.commentButtonColor || ""));
  }
  get commentButtonColor() {
    const { color: t, opacity: e } = this.#Aa.commentData;
    return t ? this.#da._commentManager.makeCommentColor(t, e) : null;
  }
  focusCommentButton() {
    setTimeout(() => {
      this.#fa?.focus();
    }, 0);
  }
  getData() {
    const {
      richText: t,
      color: e,
      opacity: i,
      creationDate: s,
      modificationDate: n,
    } = this.#Aa.commentData;
    return {
      contentsObj: { str: this.comment },
      richText: t,
      color: e,
      opacity: i,
      creationDate: s,
      modificationDate: n,
    };
  }
  get elementBeforePopup() {
    return this.#fa;
  }
  get comment() {
    return ((this.#xa ||= this.#Aa.commentText), this.#xa);
  }
  set comment(t) {
    t !== this.comment && (this.#Aa.commentText = this.#xa = t);
  }
  focus() {
    this.#Aa.container?.focus();
  }
  get parentBoundingClientRect() {
    return this.#Aa.layer.getBoundingClientRect();
  }
  setCommentButtonStates({ selected: t, hasPopup: e }) {
    this.#fa &&
      (this.#fa.classList.toggle("selected", t), (this.#fa.ariaExpanded = e));
  }
  setSelectedCommentButton(t) {
    this.#fa.classList.toggle("selected", t);
  }
  get commentPopupPosition() {
    if (this.#Pe) return this.#Pe;
    const { x: t, y: e, height: i } = this.#fa.getBoundingClientRect(),
      {
        x: s,
        y: n,
        width: r,
        height: a,
      } = this.#Aa.layer.getBoundingClientRect();
    return [(t - s) / r, (e + i - n) / a];
  }
  set commentPopupPosition(t) {
    this.#Pe = t;
  }
  hasDefaultPopupPosition() {
    return null === this.#Pe;
  }
  get commentButtonPosition() {
    return this.#ba;
  }
  get commentButtonWidth() {
    return (
      this.#fa.getBoundingClientRect().width /
      this.parentBoundingClientRect.width
    );
  }
  editComment(t) {
    const [e, i] = this.#Pe || this.commentButtonPosition.map((t) => t / 100),
      s = this.parentBoundingClientRect,
      { x: n, y: r, width: a, height: o } = s;
    this.#et.showDialog(null, this, n + e * a, r + i * o, {
      ...t,
      parentDimensions: s,
    });
  }
  render() {
    if (this.#ga) return;
    const t = (this.#ga = document.createElement("div"));
    if (((t.className = "popup"), this.#oa)) {
      const e = (t.style.outlineColor = F.makeHexColor(...this.#oa));
      t.style.backgroundColor = `color-mix(in srgb, ${e} 30%, white)`;
    }
    const e = document.createElement("span");
    if (((e.className = "header"), this.#ya?.str)) {
      const t = document.createElement("span");
      ((t.className = "title"),
        e.append(t),
        ({ dir: t.dir, str: t.textContent } = this.#ya));
    }
    if ((t.append(e), this.#ha)) {
      const t = document.createElement("time");
      ((t.className = "popupDate"),
        t.setAttribute("data-l10n-id", "pdfjs-annotation-date-time-string"),
        t.setAttribute(
          "data-l10n-args",
          JSON.stringify({ dateObj: this.#ha.valueOf() }),
        ),
        (t.dateTime = this.#ha.toISOString()),
        e.append(t));
    }
    (St(
      {
        html: this.#Ta || this.#la.str,
        dir: this.#la?.dir,
        className: "popupContent",
      },
      t,
    ),
      this.#Ot.append(t));
  }
  get #Ta() {
    const t = this.#_e,
      e = this.#la;
    return !t?.str || (e?.str && e.str !== t.str)
      ? null
      : this.#_e.html || null;
  }
  get #Ma() {
    return this.#Ta?.attributes?.style?.fontSize || 0;
  }
  get #Da() {
    return this.#Ta?.attributes?.style?.color || null;
  }
  #Pa(t) {
    const e = [],
      i = {
        str: t,
        html: {
          name: "div",
          attributes: { dir: "auto" },
          children: [{ name: "p", children: e }],
        },
      },
      s = {
        style: {
          color: this.#Da,
          fontSize: this.#Ma
            ? `calc(${this.#Ma}px * var(--total-scale-factor))`
            : "",
        },
      };
    for (const n of t.split("\n"))
      e.push({ name: "span", value: n, attributes: s });
    return i;
  }
  #Hr(t) {
    t.altKey ||
      t.shiftKey ||
      t.ctrlKey ||
      t.metaKey ||
      (("Enter" === t.key || ("Escape" === t.key && this.#pa)) && this.#aa());
  }
  updateEdited({ rect: t, popup: e, deleted: i }) {
    if (this.#et)
      return (
        i
          ? (this.remove(), (this.#xa = null))
          : e &&
            (e.deleted ? this.remove() : (this.#Ca(), (this.#xa = e.text))),
        void (t && ((this.#ba = null), this.#Ea(), this.#_a()))
      );
    i || e?.deleted
      ? this.remove()
      : (this.#Sa(),
        (this.#$r ||= { contentsObj: this.#la, richText: this.#_e }),
        t && (this.#V = null),
        e &&
          e.text &&
          ((this.#_e = this.#Pa(e.text)),
          (this.#ha = at.toDateObject(e.date)),
          (this.#la = null)),
        this.#ga?.remove(),
        (this.#ga = null));
  }
  resetEdited() {
    this.#$r &&
      (({ contentsObj: this.#la, richText: this.#_e } = this.#$r),
      (this.#$r = null),
      this.#ga?.remove(),
      (this.#ga = null),
      (this.#V = null));
  }
  remove() {
    if (
      (this.#ma?.abort(),
      (this.#ma = null),
      this.#ga?.remove(),
      (this.#ga = null),
      (this.#wa = !1),
      (this.#pa = !1),
      this.#fa?.remove(),
      (this.#fa = null),
      this.trigger)
    )
      for (const t of this.trigger) t.classList.remove("popupTriggerArea");
  }
  #ka() {
    if (null !== this.#V) return;
    const {
      page: { view: t },
      viewport: {
        rawDims: { pageWidth: e, pageHeight: i, pageX: s, pageY: n },
      },
    } = this.#da;
    let r = !!this.#ua,
      a = r ? this.#ua : this.#va;
    for (const u of this.#ca)
      if (!a || null !== F.intersect(u.data.rect, a)) {
        ((a = u.data.rect), (r = !0));
        break;
      }
    const o = F.normalizeRect([
        a[0],
        t[3] - a[1] + t[1],
        a[2],
        t[3] - a[3] + t[1],
      ]),
      l = r ? a[2] - a[0] + 5 : 0,
      h = o[0] + l,
      c = o[1];
    this.#V = [(100 * (h - s)) / e, (100 * (c - n)) / i];
    const { style: d } = this.#Ot;
    ((d.left = `${this.#V[0]}%`), (d.top = `${this.#V[1]}%`));
  }
  #aa() {
    this.#et
      ? this.#et.toggleCommentPopup(this, !1)
      : ((this.#pa = !this.#pa),
        this.#pa
          ? (this.#na(),
            this.#Ot.addEventListener("click", this.#ra),
            this.#Ot.addEventListener("keydown", this.#ta))
          : (this.#ia(),
            this.#Ot.removeEventListener("click", this.#ra),
            this.#Ot.removeEventListener("keydown", this.#ta)));
  }
  #na() {
    (this.#ga || this.render(),
      this.isVisible
        ? this.#pa && this.#Ot.classList.add("focused")
        : (this.#ka(),
          (this.#Ot.hidden = !1),
          (this.#Ot.style.zIndex = parseInt(this.#Ot.style.zIndex) + 1e3)));
  }
  #ia() {
    (this.#Ot.classList.remove("focused"),
      !this.#pa &&
        this.isVisible &&
        ((this.#Ot.hidden = !0),
        (this.#Ot.style.zIndex = parseInt(this.#Ot.style.zIndex) - 1e3)));
  }
  forceHide() {
    ((this.#wa = this.isVisible), this.#wa && (this.#Ot.hidden = !0));
  }
  maybeShow() {
    this.#et ||
      (this.#Sa(),
      this.#wa &&
        (this.#ga || this.#na(), (this.#wa = !1), (this.#Ot.hidden = !1)));
  }
  get isVisible() {
    return !this.#et && !1 === this.#Ot.hidden;
  }
}
class ks extends vs {
  constructor(t) {
    (super(t, { isRenderable: !0, ignoreBorder: !0 }),
      (this.textContent = t.data.textContent),
      (this.textPosition = t.data.textPosition),
      (this.annotationEditorType = l.FREETEXT));
  }
  render() {
    if (
      (this.container.classList.add("freeTextAnnotation"), this.textContent)
    ) {
      const t = (this.contentElement = document.createElement("div"));
      (t.classList.add("annotationTextContent"),
        t.setAttribute("role", "comment"));
      for (const e of this.textContent) {
        const i = document.createElement("span");
        ((i.textContent = e), t.append(i));
      }
      this.container.append(t);
    }
    return (
      !this.data.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this._editOnDoubleClick(),
      this.container
    );
  }
}
class Is extends vs {
  #Ia = null;
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0 });
  }
  render() {
    this.container.classList.add("lineAnnotation");
    const { data: t, width: e, height: i } = this,
      s = this.svgFactory.create(e, i, !0),
      n = (this.#Ia = this.svgFactory.createElement("svg:line"));
    return (
      n.setAttribute("x1", t.rect[2] - t.lineCoordinates[0]),
      n.setAttribute("y1", t.rect[3] - t.lineCoordinates[1]),
      n.setAttribute("x2", t.rect[2] - t.lineCoordinates[2]),
      n.setAttribute("y2", t.rect[3] - t.lineCoordinates[3]),
      n.setAttribute("stroke-width", t.borderStyle.width || 1),
      n.setAttribute("stroke", "transparent"),
      n.setAttribute("fill", "transparent"),
      s.append(n),
      this.container.append(s),
      !t.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container
    );
  }
  getElementsToTriggerPopup() {
    return this.#Ia;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class Rs extends vs {
  #Ra = null;
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0 });
  }
  render() {
    this.container.classList.add("squareAnnotation");
    const { data: t, width: e, height: i } = this,
      s = this.svgFactory.create(e, i, !0),
      n = t.borderStyle.width,
      r = (this.#Ra = this.svgFactory.createElement("svg:rect"));
    return (
      r.setAttribute("x", n / 2),
      r.setAttribute("y", n / 2),
      r.setAttribute("width", e - n),
      r.setAttribute("height", i - n),
      r.setAttribute("stroke-width", n || 1),
      r.setAttribute("stroke", "transparent"),
      r.setAttribute("fill", "transparent"),
      s.append(r),
      this.container.append(s),
      !t.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container
    );
  }
  getElementsToTriggerPopup() {
    return this.#Ra;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class Bs extends vs {
  #Ba = null;
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0 });
  }
  render() {
    this.container.classList.add("circleAnnotation");
    const { data: t, width: e, height: i } = this,
      s = this.svgFactory.create(e, i, !0),
      n = t.borderStyle.width,
      r = (this.#Ba = this.svgFactory.createElement("svg:ellipse"));
    return (
      r.setAttribute("cx", e / 2),
      r.setAttribute("cy", i / 2),
      r.setAttribute("rx", e / 2 - n / 2),
      r.setAttribute("ry", i / 2 - n / 2),
      r.setAttribute("stroke-width", n || 1),
      r.setAttribute("stroke", "transparent"),
      r.setAttribute("fill", "transparent"),
      s.append(r),
      this.container.append(s),
      !t.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container
    );
  }
  getElementsToTriggerPopup() {
    return this.#Ba;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class Fs extends vs {
  #Fa = null;
  constructor(t) {
    (super(t, { isRenderable: !0, ignoreBorder: !0 }),
      (this.containerClassName = "polylineAnnotation"),
      (this.svgElementName = "svg:polyline"));
  }
  render() {
    this.container.classList.add(this.containerClassName);
    const {
      data: { rect: t, vertices: e, borderStyle: i, popupRef: s },
      width: n,
      height: r,
    } = this;
    if (!e) return this.container;
    const a = this.svgFactory.create(n, r, !0);
    let o = [];
    for (let h = 0, c = e.length; h < c; h += 2) {
      const i = e[h] - t[0],
        s = t[3] - e[h + 1];
      o.push(`${i},${s}`);
    }
    o = o.join(" ");
    const l = (this.#Fa = this.svgFactory.createElement(this.svgElementName));
    return (
      l.setAttribute("points", o),
      l.setAttribute("stroke-width", i.width || 1),
      l.setAttribute("stroke", "transparent"),
      l.setAttribute("fill", "transparent"),
      a.append(l),
      this.container.append(a),
      !s &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container
    );
  }
  getElementsToTriggerPopup() {
    return this.#Fa;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class Ls extends Fs {
  constructor(t) {
    (super(t),
      (this.containerClassName = "polygonAnnotation"),
      (this.svgElementName = "svg:polygon"));
  }
}
class Os extends vs {
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0 });
  }
  render() {
    return (
      this.container.classList.add("caretAnnotation"),
      !this.data.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container
    );
  }
}
class Ns extends vs {
  #La = null;
  #Oa = [];
  constructor(t) {
    (super(t, { isRenderable: !0, ignoreBorder: !0 }),
      (this.containerClassName = "inkAnnotation"),
      (this.svgElementName = "svg:polyline"),
      (this.annotationEditorType =
        "InkHighlight" === this.data.it ? l.HIGHLIGHT : l.INK));
  }
  #Na(t, e) {
    switch (t) {
      case 90:
        return {
          transform: `rotate(90) translate(${-e[0]},${e[1]}) scale(1,-1)`,
          width: e[3] - e[1],
          height: e[2] - e[0],
        };
      case 180:
        return {
          transform: `rotate(180) translate(${-e[2]},${e[1]}) scale(1,-1)`,
          width: e[2] - e[0],
          height: e[3] - e[1],
        };
      case 270:
        return {
          transform: `rotate(270) translate(${-e[2]},${e[3]}) scale(1,-1)`,
          width: e[3] - e[1],
          height: e[2] - e[0],
        };
      default:
        return {
          transform: `translate(${-e[0]},${e[3]}) scale(1,-1)`,
          width: e[2] - e[0],
          height: e[3] - e[1],
        };
    }
  }
  render() {
    this.container.classList.add(this.containerClassName);
    const {
        data: {
          rect: t,
          rotation: e,
          inkLists: i,
          borderStyle: s,
          popupRef: n,
        },
      } = this,
      { transform: r, width: a, height: o } = this.#Na(e, t),
      l = this.svgFactory.create(a, o, !0),
      h = (this.#La = this.svgFactory.createElement("svg:g"));
    (l.append(h),
      h.setAttribute("stroke-width", s.width || 1),
      h.setAttribute("stroke-linecap", "round"),
      h.setAttribute("stroke-linejoin", "round"),
      h.setAttribute("stroke-miterlimit", 10),
      h.setAttribute("stroke", "transparent"),
      h.setAttribute("fill", "transparent"),
      h.setAttribute("transform", r));
    for (let c = 0, d = i.length; c < d; c++) {
      const t = this.svgFactory.createElement(this.svgElementName);
      (this.#Oa.push(t), t.setAttribute("points", i[c].join(",")), h.append(t));
    }
    return (
      !n &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container.append(l),
      this._editOnDoubleClick(),
      this.container
    );
  }
  updateEdited(t) {
    super.updateEdited(t);
    const { thickness: e, points: i, rect: s } = t,
      n = this.#La;
    if ((e >= 0 && n.setAttribute("stroke-width", e || 1), i))
      for (let r = 0, a = this.#Oa.length; r < a; r++)
        this.#Oa[r].setAttribute("points", i[r].join(","));
    if (s) {
      const {
        transform: t,
        width: e,
        height: i,
      } = this.#Na(this.data.rotation, s);
      (n.parentElement.setAttribute("viewBox", `0 0 ${e} ${i}`),
        n.setAttribute("transform", t));
    }
  }
  getElementsToTriggerPopup() {
    return this.#Oa;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
}
class Us extends vs {
  constructor(t) {
    (super(t, { isRenderable: !0, ignoreBorder: !0, createQuadrilaterals: !0 }),
      (this.annotationEditorType = l.HIGHLIGHT));
  }
  render() {
    const {
      data: { overlaidText: t, popupRef: e },
    } = this;
    if (
      (!e &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container.classList.add("highlightAnnotation"),
      this._editOnDoubleClick(),
      t)
    ) {
      const e = document.createElement("mark");
      (e.classList.add("overlaidText"),
        (e.textContent = t),
        this.container.append(e));
    }
    return this.container;
  }
}
class zs extends vs {
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0, createQuadrilaterals: !0 });
  }
  render() {
    const {
      data: { overlaidText: t, popupRef: e },
    } = this;
    if (
      (!e &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container.classList.add("underlineAnnotation"),
      t)
    ) {
      const e = document.createElement("u");
      (e.classList.add("overlaidText"),
        (e.textContent = t),
        this.container.append(e));
    }
    return this.container;
  }
}
class Hs extends vs {
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0, createQuadrilaterals: !0 });
  }
  render() {
    const {
      data: { overlaidText: t, popupRef: e },
    } = this;
    if (
      (!e &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container.classList.add("squigglyAnnotation"),
      t)
    ) {
      const e = document.createElement("u");
      (e.classList.add("overlaidText"),
        (e.textContent = t),
        this.container.append(e));
    }
    return this.container;
  }
}
class js extends vs {
  constructor(t) {
    super(t, { isRenderable: !0, ignoreBorder: !0, createQuadrilaterals: !0 });
  }
  render() {
    const {
      data: { overlaidText: t, popupRef: e },
    } = this;
    if (
      (!e &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this.container.classList.add("strikeoutAnnotation"),
      t)
    ) {
      const e = document.createElement("s");
      (e.classList.add("overlaidText"),
        (e.textContent = t),
        this.container.append(e));
    }
    return this.container;
  }
}
class Gs extends vs {
  constructor(t) {
    (super(t, { isRenderable: !0, ignoreBorder: !0 }),
      (this.annotationEditorType = l.STAMP));
  }
  render() {
    return (
      this.container.classList.add("stampAnnotation"),
      this.container.setAttribute("role", "img"),
      !this.data.popupRef &&
        this.hasPopupData &&
        ((this.hasOwnCommentButton = !0), this._createPopup()),
      this._editOnDoubleClick(),
      this.container
    );
  }
}
class Vs extends vs {
  #Ua = null;
  constructor(t) {
    super(t, { isRenderable: !0 });
    const { file: e } = this.data;
    ((this.filename = e.filename),
      (this.content = e.content),
      this.linkService.eventBus?.dispatch("fileattachmentannotation", {
        source: this,
        ...e,
      }));
  }
  render() {
    this.container.classList.add("fileAttachmentAnnotation");
    const { container: t, data: e } = this;
    let i;
    (e.hasAppearance || 0 === e.fillAlpha
      ? (i = document.createElement("div"))
      : ((i = document.createElement("img")),
        (i.src = `${this.imageResourcesPath}annotation-${/paperclip/i.test(e.name) ? "paperclip" : "pushpin"}.svg`),
        e.fillAlpha &&
          e.fillAlpha < 1 &&
          (i.style = `filter: opacity(${Math.round(100 * e.fillAlpha)}%);`)),
      i.addEventListener("dblclick", this.#za.bind(this)),
      (this.#Ua = i));
    const { isMac: s } = R.platform;
    return (
      t.addEventListener("keydown", (t) => {
        "Enter" === t.key && (s ? t.metaKey : t.ctrlKey) && this.#za();
      }),
      !e.popupRef && this.hasPopupData
        ? ((this.hasOwnCommentButton = !0), this._createPopup())
        : i.classList.add("popupTriggerArea"),
      t.append(i),
      t
    );
  }
  getElementsToTriggerPopup() {
    return this.#Ua;
  }
  addHighlightArea() {
    this.container.classList.add("highlightArea");
  }
  #za() {
    this.downloadManager?.openOrDownloadData(this.content, this.filename);
  }
}
class Ws {
  #Ha = null;
  #ja = null;
  #Q = null;
  #Ga = new Map();
  #Va = null;
  #Wa = null;
  #ca = [];
  #$a = !1;
  constructor({
    div: t,
    accessibilityManager: e,
    annotationCanvasMap: i,
    annotationEditorUIManager: s,
    page: n,
    viewport: r,
    structTreeLayer: a,
    commentManager: o,
    linkService: l,
    annotationStorage: h,
  }) {
    ((this.div = t),
      (this.#Ha = e),
      (this.#ja = i),
      (this.#Va = a || null),
      (this.#Wa = l || null),
      (this.#Q = h || new $t()),
      (this.page = n),
      (this.viewport = r),
      (this.zIndex = 0),
      (this._annotationEditorUIManager = s),
      (this._commentManager = o || null));
  }
  hasEditableAnnotations() {
    return this.#Ga.size > 0;
  }
  async render(t) {
    const { annotations: e } = t,
      i = this.div;
    dt(i, this.viewport);
    const s = new Map(),
      n = [],
      r = {
        data: null,
        layer: i,
        linkService: this.#Wa,
        downloadManager: t.downloadManager,
        imageResourcesPath: t.imageResourcesPath || "",
        renderForms: !1 !== t.renderForms,
        svgFactory: new gs(),
        annotationStorage: this.#Q,
        enableComment: !0 === t.enableComment,
        enableScripting: !0 === t.enableScripting,
        hasJSActions: t.hasJSActions,
        fieldObjects: t.fieldObjects,
        parent: this,
        elements: null,
      };
    for (const a of e) {
      if (a.noHTML) continue;
      const t = a.annotationType === u.POPUP;
      if (t) {
        const t = s.get(a.id);
        if (!t) continue;
        if (!this._commentManager) {
          n.push(a);
          continue;
        }
        r.elements = t;
      } else if (a.rect[2] === a.rect[0] || a.rect[3] === a.rect[1]) continue;
      r.data = a;
      const e = bs.create(r);
      if (!e.isRenderable) continue;
      t ||
        (this.#ca.push(e),
        a.popupRef && s.getOrInsertComputed(a.popupRef, H).push(e));
      const i = e.render();
      (a.hidden && (i.style.visibility = "hidden"),
        e._isEditable &&
          (this.#Ga.set(e.data.id, e),
          this._annotationEditorUIManager?.renderAnnotationElement(e)));
    }
    await this.#Xa();
    for (const a of n) {
      const t = (r.elements = s.get(a.id));
      r.data = a;
      const e = bs.create(r);
      if (!e.isRenderable) continue;
      const i = e.render();
      ((e.contentElement.id = `${z}${a.id}`),
        a.hidden && (i.style.visibility = "hidden"),
        t.at(-1).container.after(i));
    }
    this.#qa();
  }
  async #Xa() {
    if (0 === this.#ca.length) return;
    this.div.replaceChildren();
    const t = [];
    if (!this.#$a) {
      this.#$a = !0;
      for (const {
        contentElement: e,
        data: { id: i },
      } of this.#ca) {
        const s = (e.id = `${z}${i}`);
        t.push(
          this.#Va?.getAriaAttributes(s).then((t) => {
            if (t) for (const [i, s] of t) e.setAttribute(i, s);
          }),
        );
      }
    }
    this.#ca.sort(
      (
        {
          data: {
            rect: [t, e, i, s],
          },
        },
        {
          data: {
            rect: [n, r, a, o],
          },
        },
      ) => {
        if (t === i && e === s) return 1;
        if (n === a && r === o) return -1;
        const l = (e + s) / 2,
          h = (r + o) / 2;
        return l >= o && h <= e
          ? -1
          : h >= s && l <= r
            ? 1
            : (t + i) / 2 - (n + a) / 2;
      },
    );
    const e = document.createDocumentFragment();
    for (const i of this.#ca)
      (e.append(i.container),
        this._commentManager
          ? (i.extraPopupElement?.popup || i.popup)?.renderCommentButton()
          : i.extraPopupElement && e.append(i.extraPopupElement.render()));
    if ((this.div.append(e), await Promise.all(t), this.#Ha))
      for (const i of this.#ca)
        this.#Ha.addPointerInTextLayer(i.contentElement, !1);
  }
  async addLinkAnnotations(t) {
    const e = {
      data: null,
      layer: this.div,
      linkService: this.#Wa,
      svgFactory: new gs(),
      parent: this,
    };
    for (const i of t) {
      ((i.borderStyle ||= Ws._defaultBorderStyle), (e.data = i));
      const t = bs.create(e);
      t.isRenderable &&
        (t.render(), (t.contentElement.id = `${z}${i.id}`), this.#ca.push(t));
    }
    await this.#Xa();
  }
  update({ viewport: t }) {
    const e = this.div;
    ((this.viewport = t),
      dt(e, { rotation: t.rotation }),
      this.#qa(),
      (e.hidden = !1));
  }
  #qa() {
    if (!this.#ja) return;
    const t = this.div;
    for (const [e, i] of this.#ja) {
      const s = t.querySelector(`[data-annotation-id="${e}"]`);
      if (!s) continue;
      i.className = "annotationContent";
      const { firstChild: n } = s;
      n
        ? "CANVAS" === n.nodeName
          ? n.replaceWith(i)
          : n.classList.contains("annotationContent")
            ? n.after(i)
            : n.before(i)
        : s.append(i);
      const r = this.#Ga.get(e);
      r &&
        (r._hasNoCanvas
          ? (this._annotationEditorUIManager?.setMissingCanvas(e, s.id, i),
            (r._hasNoCanvas = !1))
          : (r.canvas = i));
    }
    this.#ja.clear();
  }
  getEditableAnnotations() {
    return Array.from(this.#Ga.values());
  }
  getEditableAnnotation(t) {
    return this.#Ga.get(t);
  }
  addFakeAnnotation(t) {
    const { div: e } = this,
      { id: i, rotation: s } = t,
      n = new ys({
        data: { id: i, rect: t.getPDFRect(), rotation: s },
        editor: t,
        layer: e,
        parent: this,
        enableComment: !!this._commentManager,
        linkService: this.#Wa,
        annotationStorage: this.#Q,
      });
    return (
      n.render(),
      (n.contentElement.id = `${z}${i}`),
      n.createOrUpdatePopup(),
      this.#ca.push(n),
      n
    );
  }
  removeAnnotation(t) {
    const e = this.#ca.findIndex((e) => e.data.id === t);
    if (e < 0) return;
    const [i] = this.#ca.splice(e, 1);
    this.#Ha?.removePointerInTextLayer(i.contentElement);
  }
  updateFakeAnnotations(t) {
    if (0 !== t.length) {
      for (const e of t) e.updateFakeAnnotationElement(this);
      this.#Xa();
    }
  }
  togglePointerEvents(t = !1) {
    this.div.classList.toggle("disabled", !t);
  }
  static get _defaultBorderStyle() {
    return E(
      this,
      "_defaultBorderStyle",
      Object.freeze({
        width: 1,
        rawWidth: 1,
        style: 1,
        dashArray: [3],
        horizontalCornerRadius: 0,
        verticalCornerRadius: 0,
      }),
    );
  }
}
const $s = /\r\n?|\n/g;
class Xs extends Ut {
  #Ka = "";
  #Ya = `${this.id}-editor`;
  #Ja = null;
  #Ma;
  _colorPicker = null;
  static _freeTextDefaultContent = "";
  static _internalPadding = 0;
  static _defaultColor = null;
  static _defaultFontSize = 10;
  static get _keyboardManager() {
    const t = Xs.prototype,
      e = (t) => t.isEmpty(),
      i = Ft.TRANSLATE_SMALL,
      s = Ft.TRANSLATE_BIG;
    return E(
      this,
      "_keyboardManager",
      new Rt([
        [
          ["ctrl+s", "mac+meta+s", "ctrl+p", "mac+meta+p"],
          t.commitOrRemove,
          { bubbles: !0 },
        ],
        [
          ["ctrl+Enter", "mac+meta+Enter", "Escape", "mac+Escape"],
          t.commitOrRemove,
        ],
        [
          ["ArrowLeft", "mac+ArrowLeft"],
          t._translateEmpty,
          { args: [-i, 0], checker: e },
        ],
        [
          ["ctrl+ArrowLeft", "mac+shift+ArrowLeft"],
          t._translateEmpty,
          { args: [-s, 0], checker: e },
        ],
        [
          ["ArrowRight", "mac+ArrowRight"],
          t._translateEmpty,
          { args: [i, 0], checker: e },
        ],
        [
          ["ctrl+ArrowRight", "mac+shift+ArrowRight"],
          t._translateEmpty,
          { args: [s, 0], checker: e },
        ],
        [
          ["ArrowUp", "mac+ArrowUp"],
          t._translateEmpty,
          { args: [0, -i], checker: e },
        ],
        [
          ["ctrl+ArrowUp", "mac+shift+ArrowUp"],
          t._translateEmpty,
          { args: [0, -s], checker: e },
        ],
        [
          ["ArrowDown", "mac+ArrowDown"],
          t._translateEmpty,
          { args: [0, i], checker: e },
        ],
        [
          ["ctrl+ArrowDown", "mac+shift+ArrowDown"],
          t._translateEmpty,
          { args: [0, s], checker: e },
        ],
      ]),
    );
  }
  static _type = "freetext";
  static _editorType = l.FREETEXT;
  constructor(t) {
    (super({ ...t, name: "freeTextEditor" }),
      (this.color = t.color || Xs._defaultColor || Ut._defaultLineColor),
      (this.#Ma = t.fontSize || Xs._defaultFontSize),
      this.annotationElementId ||
        this._uiManager.a11yAlert("pdfjs-editor-freetext-added-alert"),
      (this.canAddComment = !1));
  }
  static initialize(t, e) {
    Ut.initialize(t, e);
    const i = getComputedStyle(document.documentElement);
    this._internalPadding = parseFloat(
      i.getPropertyValue("--freetext-padding"),
    );
  }
  static updateDefaultParams(t, e) {
    switch (t) {
      case h.FREETEXT_SIZE:
        Xs._defaultFontSize = e;
        break;
      case h.FREETEXT_COLOR:
        Xs._defaultColor = e;
    }
  }
  updateParams(t, e) {
    switch (t) {
      case h.FREETEXT_SIZE:
        this.#Qa(e);
        break;
      case h.FREETEXT_COLOR:
        this.#Ca(e);
    }
  }
  static get defaultPropertiesToUpdate() {
    return [
      [h.FREETEXT_SIZE, Xs._defaultFontSize],
      [h.FREETEXT_COLOR, Xs._defaultColor || Ut._defaultLineColor],
    ];
  }
  get propertiesToUpdate() {
    return [
      [h.FREETEXT_SIZE, this.#Ma],
      [h.FREETEXT_COLOR, this.color],
    ];
  }
  get toolbarButtons() {
    return (
      (this._colorPicker ||= new hs(this)),
      [["colorPicker", this._colorPicker]]
    );
  }
  get colorType() {
    return h.FREETEXT_COLOR;
  }
  #Qa(t) {
    const e = (t) => {
        ((this.editorDiv.style.fontSize = `calc(${t}px * var(--total-scale-factor))`),
          this.translate(0, -(t - this.#Ma) * this.parentScale),
          (this.#Ma = t),
          this.#Za());
      },
      i = this.#Ma;
    this.addCommands({
      cmd: e.bind(this, t),
      undo: e.bind(this, i),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: h.FREETEXT_SIZE,
      overwriteIfSameType: !0,
      keepUndo: !0,
    });
  }
  onUpdatedColor() {
    ((this.editorDiv.style.color = this.color),
      this._colorPicker?.update(this.color),
      super.onUpdatedColor());
  }
  #Ca(t) {
    const e = (t) => {
        ((this.color = t), this.onUpdatedColor());
      },
      i = this.color;
    this.addCommands({
      cmd: e.bind(this, t),
      undo: e.bind(this, i),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: h.FREETEXT_COLOR,
      overwriteIfSameType: !0,
      keepUndo: !0,
    });
  }
  _translateEmpty(t, e) {
    this._uiManager.translateSelectedEditors(t, e, !0);
  }
  getInitialTranslation() {
    const t = this.parentScale;
    return [-Xs._internalPadding * t, -(Xs._internalPadding + this.#Ma) * t];
  }
  rebuild() {
    this.parent &&
      (super.rebuild(),
      null !== this.div && (this.isAttachedToDOM || this.parent.add(this)));
  }
  enableEditMode() {
    if (!super.enableEditMode()) return !1;
    (this.overlayDiv.classList.remove("enabled"),
      (this.editorDiv.contentEditable = !0),
      (this._isDraggable = !1),
      this.div.removeAttribute("aria-activedescendant"),
      (this.#Ja = new AbortController()));
    const t = this._uiManager.combinedSignal(this.#Ja);
    return (
      this.editorDiv.addEventListener(
        "keydown",
        this.editorDivKeydown.bind(this),
        { signal: t },
      ),
      this.editorDiv.addEventListener("focus", this.editorDivFocus.bind(this), {
        signal: t,
      }),
      this.editorDiv.addEventListener("blur", this.editorDivBlur.bind(this), {
        signal: t,
      }),
      this.editorDiv.addEventListener("input", this.editorDivInput.bind(this), {
        signal: t,
      }),
      this.editorDiv.addEventListener("paste", this.editorDivPaste.bind(this), {
        signal: t,
      }),
      !0
    );
  }
  disableEditMode() {
    return (
      !!super.disableEditMode() &&
      (this.overlayDiv.classList.add("enabled"),
      (this.editorDiv.contentEditable = !1),
      this.div.setAttribute("aria-activedescendant", this.#Ya),
      (this._isDraggable = !0),
      this.#Ja?.abort(),
      (this.#Ja = null),
      this.div.focus({ preventScroll: !0 }),
      (this.isEditing = !1),
      this.parent.div.classList.add("freetextEditing"),
      !0)
    );
  }
  focusin(t) {
    this._focusEventsAllowed &&
      (super.focusin(t), t.target !== this.editorDiv && this.editorDiv.focus());
  }
  onceAdded(t) {
    this.width ||
      (this.enableEditMode(),
      t && this.editorDiv.focus(),
      this._initialOptions?.isCentered && this.center(),
      (this._initialOptions = null));
  }
  isEmpty() {
    return !this.editorDiv || "" === this.editorDiv.innerText.trim();
  }
  remove() {
    ((this.isEditing = !1),
      this.parent &&
        (this.parent.setEditingState(!0),
        this.parent.div.classList.add("freetextEditing")),
      super.remove());
  }
  #to() {
    const t = [];
    this.editorDiv.normalize();
    let e = null;
    for (const i of this.editorDiv.childNodes)
      (e?.nodeType === Node.TEXT_NODE && "BR" === i.nodeName) ||
        (t.push(Xs.#eo(i)), (e = i));
    return t.join("\n");
  }
  #Za() {
    const [t, e] = this.parentDimensions;
    let i;
    if (this.isAttachedToDOM) i = this.div.getBoundingClientRect();
    else {
      const { currentLayer: t, div: e } = this,
        s = e.style.display,
        n = e.classList.contains("hidden");
      (e.classList.remove("hidden"),
        (e.style.display = "hidden"),
        t.div.append(this.div),
        (i = e.getBoundingClientRect()),
        e.remove(),
        (e.style.display = s),
        e.classList.toggle("hidden", n));
    }
    (this.rotation % 180 == this.parentRotation % 180
      ? ((this.width = i.width / t), (this.height = i.height / e))
      : ((this.width = i.height / t), (this.height = i.width / e)),
      this.fixAndSetPosition());
  }
  commit() {
    if (!this.isInEditMode()) return;
    (super.commit(), this.disableEditMode());
    const t = this.#Ka,
      e = (this.#Ka = this.#to().trimEnd());
    if (t === e) return;
    const i = (t) => {
      ((this.#Ka = t),
        t
          ? (this.#io(), this._uiManager.rebuild(this), this.#Za())
          : this.remove());
    };
    (this.addCommands({
      cmd: () => {
        i(e);
      },
      undo: () => {
        i(t);
      },
      mustExec: !1,
    }),
      this.#Za());
  }
  shouldGetKeyboardEvents() {
    return this.isInEditMode();
  }
  enterInEditMode() {
    (this.enableEditMode(), this.editorDiv.focus());
  }
  keydown(t) {
    t.target === this.div &&
      "Enter" === t.key &&
      (this.enterInEditMode(), t.preventDefault());
  }
  editorDivKeydown(t) {
    Xs._keyboardManager.exec(this, t);
  }
  editorDivFocus(t) {
    this.isEditing = !0;
  }
  editorDivBlur(t) {
    this.isEditing = !1;
  }
  editorDivInput(t) {
    this.parent.div.classList.toggle("freetextEditing", this.isEmpty());
  }
  disableEditing() {
    (this.editorDiv.setAttribute("role", "comment"),
      this.editorDiv.removeAttribute("aria-multiline"));
  }
  enableEditing() {
    (this.editorDiv.setAttribute("role", "textbox"),
      this.editorDiv.setAttribute("aria-multiline", !0));
  }
  get canChangeContent() {
    return !0;
  }
  render() {
    if (this.div) return this.div;
    let t, e;
    ((this._isCopy || this.annotationElementId) && ((t = this.x), (e = this.y)),
      super.render(),
      (this.editorDiv = document.createElement("div")),
      (this.editorDiv.className = "internal"),
      this.editorDiv.setAttribute("id", this.#Ya),
      this.editorDiv.setAttribute("data-l10n-id", "pdfjs-free-text2"),
      this.editorDiv.setAttribute("data-l10n-attrs", "default-content"),
      this.enableEditing(),
      (this.editorDiv.contentEditable = !0));
    const { style: i } = this.editorDiv;
    if (
      ((i.fontSize = `calc(${this.#Ma}px * var(--total-scale-factor))`),
      (i.color = this.color),
      this.div.append(this.editorDiv),
      (this.overlayDiv = document.createElement("div")),
      this.overlayDiv.classList.add("overlay", "enabled"),
      this.div.append(this.overlayDiv),
      this._isCopy || this.annotationElementId)
    ) {
      const [i, s] = this.parentDimensions;
      if (this.annotationElementId) {
        const { position: n } = this._initialData;
        let [r, a] = this.getInitialTranslation();
        [r, a] = this.pageTranslationToScreen(r, a);
        const [o, l] = this.pageDimensions,
          [h, c] = this.pageTranslation;
        let d, u;
        switch (this.rotation) {
          case 0:
            ((d = t + (n[0] - h) / o), (u = e + this.height - (n[1] - c) / l));
            break;
          case 90:
            ((d = t + (n[0] - h) / o),
              (u = e - (n[1] - c) / l),
              ([r, a] = [a, -r]));
            break;
          case 180:
            ((d = t - this.width + (n[0] - h) / o),
              (u = e - (n[1] - c) / l),
              ([r, a] = [-r, -a]));
            break;
          case 270:
            ((d = t + (n[0] - h - this.height * l) / o),
              (u = e + (n[1] - c - this.width * o) / l),
              ([r, a] = [-a, r]));
        }
        this.setAt(d * i, u * s, r, a);
      } else this._moveAfterPaste(t, e);
      (this.#io(),
        (this._isDraggable = !0),
        (this.editorDiv.contentEditable = !1));
    } else ((this._isDraggable = !1), (this.editorDiv.contentEditable = !0));
    return this.div;
  }
  static #eo(t) {
    return (
      t.nodeType === Node.TEXT_NODE ? t.nodeValue : t.innerText
    ).replaceAll($s, "");
  }
  editorDivPaste(t) {
    const e = t.clipboardData || window.clipboardData,
      { types: i } = e;
    if (1 === i.length && "text/plain" === i[0]) return;
    t.preventDefault();
    const s = Xs.#so(e.getData("text") || "").replaceAll($s, "\n");
    if (!s) return;
    const n = window.getSelection();
    if (!n.rangeCount) return;
    (this.editorDiv.normalize(), n.deleteFromDocument());
    const r = n.getRangeAt(0);
    if (!s.includes("\n"))
      return (
        r.insertNode(document.createTextNode(s)),
        this.editorDiv.normalize(),
        void n.collapseToStart()
      );
    const { startContainer: a, startOffset: o } = r,
      l = [],
      h = [];
    if (a.nodeType === Node.TEXT_NODE) {
      const t = a.parentElement;
      if (
        (h.push(a.nodeValue.slice(o).replaceAll($s, "")), t !== this.editorDiv)
      ) {
        let e = l;
        for (const i of this.editorDiv.childNodes)
          i !== t ? e.push(Xs.#eo(i)) : (e = h);
      }
      l.push(a.nodeValue.slice(0, o).replaceAll($s, ""));
    } else if (a === this.editorDiv) {
      let t = l,
        e = 0;
      for (const i of this.editorDiv.childNodes)
        (e++ === o && (t = h), t.push(Xs.#eo(i)));
    }
    ((this.#Ka = `${l.join("\n")}${s}${h.join("\n")}`), this.#io());
    const c = new Range();
    let d = Math.sumPrecise(l.map((t) => t.length));
    for (const { firstChild: u } of this.editorDiv.childNodes)
      if (u.nodeType === Node.TEXT_NODE) {
        const t = u.nodeValue.length;
        if (d <= t) {
          (c.setStart(u, d), c.setEnd(u, d));
          break;
        }
        d -= t;
      }
    (n.removeAllRanges(), n.addRange(c));
  }
  #io() {
    if ((this.editorDiv.replaceChildren(), this.#Ka))
      for (const t of this.#Ka.split("\n")) {
        const e = document.createElement("div");
        (e.append(
          t ? document.createTextNode(t) : document.createElement("br"),
        ),
          this.editorDiv.append(e));
      }
  }
  #no() {
    return this.#Ka.replaceAll(" ", " ");
  }
  static #so(t) {
    return t.replaceAll(" ", " ");
  }
  get contentDiv() {
    return this.editorDiv;
  }
  getPDFRect() {
    const t = Xs._internalPadding * this.parentScale;
    return this.getRect(t, t);
  }
  static async deserialize(t, e, i) {
    let s = null;
    if (t instanceof ks) {
      const {
        data: {
          defaultAppearanceData: { fontSize: e, fontColor: i },
          rect: n,
          rotation: r,
          id: a,
          popupRef: o,
          richText: h,
          contentsObj: c,
          creationDate: d,
          modificationDate: u,
        },
        textContent: p,
        textPosition: g,
        parent: {
          page: { pageNumber: m },
        },
      } = t;
      if (!p || 0 === p.length) return null;
      s = t = {
        annotationType: l.FREETEXT,
        color: Array.from(i),
        fontSize: e,
        value: p.join("\n"),
        position: g,
        pageIndex: m - 1,
        rect: n.slice(0),
        rotation: r,
        annotationElementId: a,
        id: a,
        deleted: !1,
        popupRef: o,
        comment: c?.str || null,
        richText: h,
        creationDate: d,
        modificationDate: u,
      };
    }
    const n = await super.deserialize(t, e, i);
    return (
      (n.#Ma = t.fontSize),
      (n.color = F.makeHexColor(...t.color)),
      (n.#Ka = Xs.#so(t.value)),
      (n._initialData = s),
      t.comment && n.setCommentData(t),
      n
    );
  }
  serialize(t = !1) {
    if (this.isEmpty()) return null;
    if (this.deleted) return this.serializeDeleted();
    const e = Ut._colorManager.convert(
        this.isAttachedToDOM
          ? getComputedStyle(this.editorDiv).color
          : this.color,
      ),
      i = Object.assign(super.serialize(t), {
        color: e,
        fontSize: this.#Ma,
        value: this.#no(),
      });
    return (
      this.addComment(i),
      t
        ? ((i.isCopy = !0), i)
        : this.annotationElementId && !this.#ro(i)
          ? null
          : ((i.id = this.annotationElementId), i)
    );
  }
  #ro(t) {
    const { value: e, fontSize: i, color: s, pageIndex: n } = this._initialData;
    return (
      this.hasEditedComment ||
      this._hasBeenMoved ||
      t.value !== e ||
      t.fontSize !== i ||
      t.color.some((t, e) => t !== s[e]) ||
      t.pageIndex !== n
    );
  }
  renderAnnotationElement(t) {
    const e = super.renderAnnotationElement(t);
    if (!e) return null;
    const { style: i } = e;
    ((i.fontSize = `calc(${this.#Ma}px * var(--total-scale-factor))`),
      (i.color = this.color),
      e.replaceChildren());
    for (const s of this.#Ka.split("\n")) {
      const t = document.createElement("div");
      (t.append(s ? document.createTextNode(s) : document.createElement("br")),
        e.append(t));
    }
    return (
      t.updateEdited({
        rect: this.getPDFRect(),
        popup:
          this._uiManager.hasCommentManager() || this.hasEditedComment
            ? this.comment
            : { text: this.#Ka },
      }),
      e
    );
  }
  resetAnnotationElement(t) {
    (super.resetAnnotationElement(t), t.resetEdited());
  }
}
class qs {
  static PRECISION = 1e-4;
  toSVGPath() {
    y("Abstract method `toSVGPath` must be implemented.");
  }
  get box() {
    y("Abstract getter `box` must be implemented.");
  }
  serialize(t, e) {
    y("Abstract method `serialize` must be implemented.");
  }
  static _rescale(t, e, i, s, n, r) {
    r ||= new Float32Array(t.length);
    for (let a = 0, o = t.length; a < o; a += 2)
      ((r[a] = e + t[a] * s), (r[a + 1] = i + t[a + 1] * n));
    return r;
  }
  static _rescaleAndSwap(t, e, i, s, n, r) {
    r ||= new Float32Array(t.length);
    for (let a = 0, o = t.length; a < o; a += 2)
      ((r[a] = e + t[a + 1] * s), (r[a + 1] = i + t[a] * n));
    return r;
  }
  static _translate(t, e, i, s) {
    s ||= new Float32Array(t.length);
    for (let n = 0, r = t.length; n < r; n += 2)
      ((s[n] = e + t[n]), (s[n + 1] = i + t[n + 1]));
    return s;
  }
  static svgRound(t) {
    return Math.round(1e4 * t);
  }
  static _normalizePoint(t, e, i, s, n) {
    switch (n) {
      case 90:
        return [1 - e / i, t / s];
      case 180:
        return [1 - t / i, 1 - e / s];
      case 270:
        return [e / i, 1 - t / s];
      default:
        return [t / i, e / s];
    }
  }
  static _normalizePagePoint(t, e, i) {
    switch (i) {
      case 90:
        return [1 - e, t];
      case 180:
        return [1 - t, 1 - e];
      case 270:
        return [e, 1 - t];
      default:
        return [t, e];
    }
  }
  static createBezierPoints(t, e, i, s, n, r) {
    return [
      (t + 5 * i) / 6,
      (e + 5 * s) / 6,
      (5 * i + n) / 6,
      (5 * s + r) / 6,
      (i + n) / 2,
      (s + r) / 2,
    ];
  }
}
class Ks {
  #ao;
  #oo = [];
  #lo;
  #ho;
  #co = [];
  #do = new Float32Array(18);
  #uo;
  #po;
  #go;
  #mo;
  #fo;
  #bo;
  #vo = [];
  static #yo = 8;
  static #wo = 2;
  static #Ao = Ks.#yo + Ks.#wo;
  constructor({ x: t, y: e }, i, s, n, r, a = 0) {
    ((this.#ao = i),
      (this.#bo = n * s),
      (this.#ho = r),
      this.#do.set([NaN, NaN, NaN, NaN, t, e], 6),
      (this.#lo = a),
      (this.#mo = Ks.#yo * s),
      (this.#go = Ks.#Ao * s),
      (this.#fo = s),
      this.#vo.push(t, e));
  }
  isEmpty() {
    return isNaN(this.#do[8]);
  }
  #xo() {
    const t = this.#do.subarray(4, 6),
      e = this.#do.subarray(16, 18),
      [i, s, n, r] = this.#ao;
    return [
      (this.#uo + (t[0] - e[0]) / 2 - i) / n,
      (this.#po + (t[1] - e[1]) / 2 - s) / r,
      (this.#uo + (e[0] - t[0]) / 2 - i) / n,
      (this.#po + (e[1] - t[1]) / 2 - s) / r,
    ];
  }
  add({ x: t, y: e }) {
    ((this.#uo = t), (this.#po = e));
    const [i, s, n, r] = this.#ao;
    let [a, o, l, h] = this.#do.subarray(8, 12);
    const c = t - l,
      d = e - h,
      u = Math.hypot(c, d);
    if (u < this.#go) return !1;
    const p = u - this.#mo,
      g = p / u,
      m = g * c,
      f = g * d;
    let b = a,
      v = o;
    ((a = l), (o = h), (l += m), (h += f), this.#vo?.push(t, e));
    const y = m / p,
      w = (-f / p) * this.#bo,
      A = y * this.#bo;
    return (
      this.#do.set(this.#do.subarray(2, 8), 0),
      this.#do.set([l + w, h + A], 4),
      this.#do.set(this.#do.subarray(14, 18), 12),
      this.#do.set([l - w, h - A], 16),
      isNaN(this.#do[6])
        ? (0 === this.#co.length &&
            (this.#do.set([a + w, o + A], 2),
            this.#co.push(NaN, NaN, NaN, NaN, (a + w - i) / n, (o + A - s) / r),
            this.#do.set([a - w, o - A], 14),
            this.#oo.push(
              NaN,
              NaN,
              NaN,
              NaN,
              (a - w - i) / n,
              (o - A - s) / r,
            )),
          this.#do.set([b, v, a, o, l, h], 6),
          !this.isEmpty())
        : (this.#do.set([b, v, a, o, l, h], 6),
          Math.abs(Math.atan2(v - o, b - a) - Math.atan2(f, m)) < Math.PI / 2
            ? (([a, o, l, h] = this.#do.subarray(2, 6)),
              this.#co.push(
                NaN,
                NaN,
                NaN,
                NaN,
                ((a + l) / 2 - i) / n,
                ((o + h) / 2 - s) / r,
              ),
              ([a, o, b, v] = this.#do.subarray(14, 18)),
              this.#oo.push(
                NaN,
                NaN,
                NaN,
                NaN,
                ((b + a) / 2 - i) / n,
                ((v + o) / 2 - s) / r,
              ),
              !0)
            : (([b, v, a, o, l, h] = this.#do.subarray(0, 6)),
              this.#co.push(
                ((b + 5 * a) / 6 - i) / n,
                ((v + 5 * o) / 6 - s) / r,
                ((5 * a + l) / 6 - i) / n,
                ((5 * o + h) / 6 - s) / r,
                ((a + l) / 2 - i) / n,
                ((o + h) / 2 - s) / r,
              ),
              ([l, h, a, o, b, v] = this.#do.subarray(12, 18)),
              this.#oo.push(
                ((b + 5 * a) / 6 - i) / n,
                ((v + 5 * o) / 6 - s) / r,
                ((5 * a + l) / 6 - i) / n,
                ((5 * o + h) / 6 - s) / r,
                ((a + l) / 2 - i) / n,
                ((o + h) / 2 - s) / r,
              ),
              !0))
    );
  }
  toSVGPath() {
    if (this.isEmpty()) return "";
    const t = this.#co,
      e = this.#oo;
    if (isNaN(this.#do[6]) && !this.isEmpty()) return this.#So();
    const i = [];
    i.push(`M${t[4]} ${t[5]}`);
    for (let s = 6; s < t.length; s += 6)
      isNaN(t[s])
        ? i.push(`L${t[s + 4]} ${t[s + 5]}`)
        : i.push(
            `C${t[s]} ${t[s + 1]} ${t[s + 2]} ${t[s + 3]} ${t[s + 4]} ${t[s + 5]}`,
          );
    this.#Eo(i);
    for (let s = e.length - 6; s >= 6; s -= 6)
      isNaN(e[s])
        ? i.push(`L${e[s + 4]} ${e[s + 5]}`)
        : i.push(
            `C${e[s]} ${e[s + 1]} ${e[s + 2]} ${e[s + 3]} ${e[s + 4]} ${e[s + 5]}`,
          );
    return (this.#Co(i), i.join(" "));
  }
  #So() {
    const [t, e, i, s] = this.#ao,
      [n, r, a, o] = this.#xo();
    return `M${(this.#do[2] - t) / i} ${(this.#do[3] - e) / s} L${(this.#do[4] - t) / i} ${(this.#do[5] - e) / s} L${n} ${r} L${a} ${o} L${(this.#do[16] - t) / i} ${(this.#do[17] - e) / s} L${(this.#do[14] - t) / i} ${(this.#do[15] - e) / s} Z`;
  }
  #Co(t) {
    const e = this.#oo;
    t.push(`L${e[4]} ${e[5]} Z`);
  }
  #Eo(t) {
    const [e, i, s, n] = this.#ao,
      r = this.#do.subarray(4, 6),
      a = this.#do.subarray(16, 18),
      [o, l, h, c] = this.#xo();
    t.push(
      `L${(r[0] - e) / s} ${(r[1] - i) / n} L${o} ${l} L${h} ${c} L${(a[0] - e) / s} ${(a[1] - i) / n}`,
    );
  }
  newFreeDrawOutline(t, e, i, s, n, r) {
    return new Ys(t, e, i, s, n, r);
  }
  getOutlines() {
    const t = this.#co,
      e = this.#oo,
      i = this.#do,
      [s, n, r, a] = this.#ao,
      o = new Float32Array((this.#vo?.length ?? 0) + 2);
    for (let c = 0, d = o.length - 2; c < d; c += 2)
      ((o[c] = (this.#vo[c] - s) / r), (o[c + 1] = (this.#vo[c + 1] - n) / a));
    if (
      ((o[o.length - 2] = (this.#uo - s) / r),
      (o[o.length - 1] = (this.#po - n) / a),
      isNaN(i[6]) && !this.isEmpty())
    )
      return this.#_o(o);
    const l = new Float32Array(this.#co.length + 24 + this.#oo.length);
    let h = t.length;
    for (let c = 0; c < h; c += 2)
      isNaN(t[c])
        ? (l[c] = l[c + 1] = NaN)
        : ((l[c] = t[c]), (l[c + 1] = t[c + 1]));
    h = this.#To(l, h);
    for (let c = e.length - 6; c >= 6; c -= 6)
      for (let t = 0; t < 6; t += 2)
        isNaN(e[c + t])
          ? ((l[h] = l[h + 1] = NaN), (h += 2))
          : ((l[h] = e[c + t]), (l[h + 1] = e[c + t + 1]), (h += 2));
    return (
      this.#Mo(l, h),
      this.newFreeDrawOutline(l, o, this.#ao, this.#fo, this.#lo, this.#ho)
    );
  }
  #_o(t) {
    const e = this.#do,
      [i, s, n, r] = this.#ao,
      [a, o, l, h] = this.#xo(),
      c = new Float32Array(36);
    return (
      c.set(
        [
          NaN,
          NaN,
          NaN,
          NaN,
          (e[2] - i) / n,
          (e[3] - s) / r,
          NaN,
          NaN,
          NaN,
          NaN,
          (e[4] - i) / n,
          (e[5] - s) / r,
          NaN,
          NaN,
          NaN,
          NaN,
          a,
          o,
          NaN,
          NaN,
          NaN,
          NaN,
          l,
          h,
          NaN,
          NaN,
          NaN,
          NaN,
          (e[16] - i) / n,
          (e[17] - s) / r,
          NaN,
          NaN,
          NaN,
          NaN,
          (e[14] - i) / n,
          (e[15] - s) / r,
        ],
        0,
      ),
      this.newFreeDrawOutline(c, t, this.#ao, this.#fo, this.#lo, this.#ho)
    );
  }
  #Mo(t, e) {
    const i = this.#oo;
    return (t.set([NaN, NaN, NaN, NaN, i[4], i[5]], e), e + 6);
  }
  #To(t, e) {
    const i = this.#do.subarray(4, 6),
      s = this.#do.subarray(16, 18),
      [n, r, a, o] = this.#ao,
      [l, h, c, d] = this.#xo();
    return (
      t.set(
        [
          NaN,
          NaN,
          NaN,
          NaN,
          (i[0] - n) / a,
          (i[1] - r) / o,
          NaN,
          NaN,
          NaN,
          NaN,
          l,
          h,
          NaN,
          NaN,
          NaN,
          NaN,
          c,
          d,
          NaN,
          NaN,
          NaN,
          NaN,
          (s[0] - n) / a,
          (s[1] - r) / o,
        ],
        e,
      ),
      e + 24
    );
  }
}
class Ys extends qs {
  #ao;
  #Do = new Float32Array(4);
  #lo;
  #ho;
  #vo;
  #fo;
  #Po;
  constructor(t, e, i, s, n, r) {
    (super(),
      (this.#Po = t),
      (this.#vo = e),
      (this.#ao = i),
      (this.#fo = s),
      (this.#lo = n),
      (this.#ho = r),
      (this.firstPoint = [NaN, NaN]),
      (this.lastPoint = [NaN, NaN]),
      this.#ko(r));
    const [a, o, l, h] = this.#Do;
    for (let c = 0, d = t.length; c < d; c += 2)
      ((t[c] = (t[c] - a) / l), (t[c + 1] = (t[c + 1] - o) / h));
    for (let c = 0, d = e.length; c < d; c += 2)
      ((e[c] = (e[c] - a) / l), (e[c + 1] = (e[c + 1] - o) / h));
  }
  toSVGPath() {
    const t = [`M${this.#Po[4]} ${this.#Po[5]}`];
    for (let e = 6, i = this.#Po.length; e < i; e += 6)
      isNaN(this.#Po[e])
        ? t.push(`L${this.#Po[e + 4]} ${this.#Po[e + 5]}`)
        : t.push(
            `C${this.#Po[e]} ${this.#Po[e + 1]} ${this.#Po[e + 2]} ${this.#Po[e + 3]} ${this.#Po[e + 4]} ${this.#Po[e + 5]}`,
          );
    return (t.push("Z"), t.join(" "));
  }
  serialize([t, e, i, s], n) {
    const r = i - t,
      a = s - e;
    let o, l;
    switch (n) {
      case 0:
        ((o = qs._rescale(this.#Po, t, s, r, -a)),
          (l = qs._rescale(this.#vo, t, s, r, -a)));
        break;
      case 90:
        ((o = qs._rescaleAndSwap(this.#Po, t, e, r, a)),
          (l = qs._rescaleAndSwap(this.#vo, t, e, r, a)));
        break;
      case 180:
        ((o = qs._rescale(this.#Po, i, e, -r, a)),
          (l = qs._rescale(this.#vo, i, e, -r, a)));
        break;
      case 270:
        ((o = qs._rescaleAndSwap(this.#Po, i, s, -r, -a)),
          (l = qs._rescaleAndSwap(this.#vo, i, s, -r, -a)));
    }
    return { outline: Array.from(o), points: [Array.from(l)] };
  }
  #ko(t) {
    const e = this.#Po;
    let i = e[4],
      s = e[5];
    const n = [i, s, i, s];
    let r = i,
      a = s,
      o = i,
      l = s;
    const h = t ? Math.max : Math.min,
      c = new Float32Array(4);
    for (let u = 6, p = e.length; u < p; u += 6) {
      const t = e[u + 4],
        d = e[u + 5];
      (isNaN(e[u])
        ? (F.pointBoundingBox(t, d, n),
          a > d ? ((r = t), (a = d)) : a === d && (r = h(r, t)),
          l < d ? ((o = t), (l = d)) : l === d && (o = h(o, t)))
        : ((c[0] = c[1] = 1 / 0),
          (c[2] = c[3] = -1 / 0),
          F.bezierBoundingBox(i, s, ...e.slice(u, u + 6), c),
          F.rectBoundingBox(c[0], c[1], c[2], c[3], n),
          a > c[1] ? ((r = c[0]), (a = c[1])) : a === c[1] && (r = h(r, c[0])),
          l < c[3] ? ((o = c[2]), (l = c[3])) : l === c[3] && (o = h(o, c[2]))),
        (i = t),
        (s = d));
    }
    const d = this.#Do;
    ((d[0] = n[0] - this.#lo),
      (d[1] = n[1] - this.#lo),
      (d[2] = n[2] - n[0] + 2 * this.#lo),
      (d[3] = n[3] - n[1] + 2 * this.#lo),
      (this.firstPoint = [r, a]),
      (this.lastPoint = [o, l]));
  }
  get box() {
    return this.#Do;
  }
  newOutliner(t, e, i, s, n, r = 0) {
    return new Ks(t, e, i, s, n, r);
  }
  getNewOutline(t, e) {
    const [i, s, n, r] = this.#Do,
      [a, o, l, h] = this.#ao,
      c = n * l,
      d = r * h,
      u = i * l + a,
      p = s * h + o,
      g = this.newOutliner(
        { x: this.#vo[0] * c + u, y: this.#vo[1] * d + p },
        this.#ao,
        this.#fo,
        t,
        this.#ho,
        e ?? this.#lo,
      );
    for (let m = 2; m < this.#vo.length; m += 2)
      g.add({ x: this.#vo[m] * c + u, y: this.#vo[m + 1] * d + p });
    return g.getOutlines();
  }
}
class Js {
  #ao;
  #Io;
  #Ro;
  #Bo = [];
  #Fo = [];
  constructor(t, e = 0, i = 0, s = !0) {
    const n = [1 / 0, 1 / 0, -1 / 0, -1 / 0],
      r = 1e-4;
    for (const { x: g, y: m, width: f, height: b } of t) {
      const t = Math.floor((g - e) / r) * r,
        i = Math.ceil((g + f + e) / r) * r,
        s = Math.floor((m - e) / r) * r,
        a = Math.ceil((m + b + e) / r) * r,
        o = [t, s, a, !0],
        l = [i, s, a, !1];
      (this.#Bo.push(o, l), F.rectBoundingBox(t, s, i, a, n));
    }
    const a = n[2] - n[0] + 2 * i,
      o = n[3] - n[1] + 2 * i,
      l = n[0] - i,
      h = n[1] - i;
    let c = s ? -1 / 0 : 1 / 0,
      d = 1 / 0;
    const u = this.#Bo.at(s ? -1 : -2),
      p = [u[0], u[2]];
    for (const g of this.#Bo) {
      const [t, e, i, n] = g;
      (!n && s
        ? e < d
          ? ((d = e), (c = t))
          : e === d && (c = Math.max(c, t))
        : n &&
          !s &&
          (e < d ? ((d = e), (c = t)) : e === d && (c = Math.min(c, t))),
        (g[0] = (t - l) / a),
        (g[1] = (e - h) / o),
        (g[2] = (i - h) / o));
    }
    ((this.#ao = new Float32Array([l, h, a, o])),
      (this.#Io = [c, d]),
      (this.#Ro = p));
  }
  getOutlines() {
    this.#Bo.sort((t, e) => t[0] - e[0] || t[1] - e[1] || t[2] - e[2]);
    const t = [];
    for (const e of this.#Bo)
      e[3]
        ? (t.push(...this.#Lo(e)), this.#Oo(e))
        : (this.#No(e), t.push(...this.#Lo(e)));
    return this.#Uo(t);
  }
  #Uo(t) {
    const e = [],
      i = new Set();
    for (const r of t) {
      const [t, i, s] = r;
      e.push([t, i, r], [t, s, r]);
    }
    e.sort((t, e) => t[1] - e[1] || t[0] - e[0]);
    for (let r = 0, a = e.length; r < a; r += 2) {
      const t = e[r][2],
        s = e[r + 1][2];
      (t.push(s), s.push(t), i.add(t), i.add(s));
    }
    const s = [];
    let n;
    for (; i.size > 0; ) {
      const t = i.values().next().value;
      let [e, r, a, o, l] = t;
      i.delete(t);
      let h = e,
        c = r;
      for (n = [e, a], s.push(n); ; ) {
        let t;
        if (i.has(o)) t = o;
        else {
          if (!i.has(l)) break;
          t = l;
        }
        (i.delete(t),
          ([e, r, a, o, l] = t),
          h !== e && (n.push(h, c, e, c === r ? r : a), (h = e)),
          (c = c === r ? a : r));
      }
      n.push(h, c);
    }
    return new Qs(s, this.#ao, this.#Io, this.#Ro);
  }
  #zo(t) {
    const e = this.#Fo;
    let i = 0,
      s = e.length - 1;
    for (; i <= s; ) {
      const n = (i + s) >> 1,
        r = e[n][0];
      if (r === t) return n;
      r < t ? (i = n + 1) : (s = n - 1);
    }
    return s + 1;
  }
  #Oo([, t, e]) {
    const i = this.#zo(t);
    this.#Fo.splice(i, 0, [t, e]);
  }
  #No([, t, e]) {
    const i = this.#zo(t);
    for (let s = i; s < this.#Fo.length; s++) {
      const [i, n] = this.#Fo[s];
      if (i !== t) break;
      if (i === t && n === e) return void this.#Fo.splice(s, 1);
    }
    for (let s = i - 1; s >= 0; s--) {
      const [i, n] = this.#Fo[s];
      if (i !== t) break;
      if (i === t && n === e) return void this.#Fo.splice(s, 1);
    }
  }
  #Lo(t) {
    const [e, i, s] = t,
      n = [[e, i, s]],
      r = this.#zo(s);
    for (let a = 0; a < r; a++) {
      const [t, i] = this.#Fo[a];
      for (let s = 0, r = n.length; s < r; s++) {
        const [, a, o] = n[s];
        if (!(i <= a || o <= t))
          if (a >= t)
            if (o > i) n[s][1] = i;
            else {
              if (1 === r) return [];
              (n.splice(s, 1), s--, r--);
            }
          else ((n[s][2] = t), o > i && n.push([e, i, o]));
      }
    }
    return n;
  }
}
class Qs extends qs {
  #ao;
  #Ho;
  constructor(t, e, i, s) {
    (super(),
      (this.#Ho = t),
      (this.#ao = e),
      (this.firstPoint = i),
      (this.lastPoint = s));
  }
  toSVGPath() {
    const t = [];
    for (const e of this.#Ho) {
      let [i, s] = e;
      t.push(`M${i} ${s}`);
      for (let n = 2; n < e.length; n += 2) {
        const r = e[n],
          a = e[n + 1];
        r === i
          ? (t.push(`V${a}`), (s = a))
          : a === s && (t.push(`H${r}`), (i = r));
      }
      t.push("Z");
    }
    return t.join(" ");
  }
  serialize([t, e, i, s], n) {
    const r = [],
      a = i - t,
      o = s - e;
    for (const l of this.#Ho) {
      const e = new Array(l.length);
      for (let i = 0; i < l.length; i += 2)
        ((e[i] = t + l[i] * a), (e[i + 1] = s - l[i + 1] * o));
      r.push(e);
    }
    return r;
  }
  get box() {
    return this.#ao;
  }
  get classNamesForOutlining() {
    return ["highlightOutline"];
  }
}
class Zs extends Ks {
  newFreeDrawOutline(t, e, i, s, n, r) {
    return new tn(t, e, i, s, n, r);
  }
}
class tn extends Ys {
  newOutliner(t, e, i, s, n, r = 0) {
    return new Zs(t, e, i, s, n, r);
  }
}
class en extends Ut {
  #jo = null;
  #Go = 0;
  #Vo;
  #Wo = null;
  #f = null;
  #$o = null;
  #Xo = null;
  #qo = 0;
  #Ko = null;
  #Yo = null;
  #O = null;
  #Jo = !1;
  #Io = null;
  #Ro = null;
  #Qo = null;
  #Te = "";
  #bo;
  #Zo = "";
  static _defaultColor = null;
  static _defaultOpacity = 1;
  static _defaultThickness = 12;
  static _type = "highlight";
  static _editorType = l.HIGHLIGHT;
  static _freeHighlightId = -1;
  static _freeHighlight = null;
  static _freeHighlightClipId = "";
  static get _keyboardManager() {
    const t = en.prototype;
    return E(
      this,
      "_keyboardManager",
      new Rt([
        [["ArrowLeft", "mac+ArrowLeft"], t._moveCaret, { args: [0] }],
        [["ArrowRight", "mac+ArrowRight"], t._moveCaret, { args: [1] }],
        [["ArrowUp", "mac+ArrowUp"], t._moveCaret, { args: [2] }],
        [["ArrowDown", "mac+ArrowDown"], t._moveCaret, { args: [3] }],
      ]),
    );
  }
  constructor(t) {
    (super({ ...t, name: "highlightEditor" }),
      (this.color = t.color || en._defaultColor),
      (this.#bo = t.thickness || en._defaultThickness),
      (this.opacity = t.opacity || en._defaultOpacity),
      (this.#Vo = t.boxes || null),
      (this.#Zo = t.methodOfCreation || ""),
      (this.#Te = t.text || ""),
      (this._isDraggable = !1),
      (this.defaultL10nId = "pdfjs-editor-highlight-editor"),
      t.highlightId > -1
        ? ((this.#Jo = !0), this.#tl(t), this.#el())
        : this.#Vo &&
          ((this.#jo = t.anchorNode),
          (this.#Go = t.anchorOffset),
          (this.#Xo = t.focusNode),
          (this.#qo = t.focusOffset),
          this.#il(),
          this.#el(),
          this.rotate(this.rotation)),
      this.annotationElementId ||
        this._uiManager.a11yAlert("pdfjs-editor-highlight-added-alert"));
  }
  get telemetryInitialData() {
    return {
      action: "added",
      type: this.#Jo ? "free_highlight" : "highlight",
      color: this._uiManager.getNonHCMColorName(this.color),
      thickness: this.#bo,
      methodOfCreation: this.#Zo,
    };
  }
  get telemetryFinalData() {
    return {
      type: "highlight",
      color: this._uiManager.getNonHCMColorName(this.color),
    };
  }
  static computeTelemetryFinalData(t) {
    return { numberOfColors: t.get("color").size };
  }
  #il() {
    const t = new Js(this.#Vo, 0.001);
    ((this.#Yo = t.getOutlines()),
      ([this.x, this.y, this.width, this.height] = this.#Yo.box));
    const e = new Js(
      this.#Vo,
      0.0025,
      0.001,
      "ltr" === this._uiManager.direction,
    );
    this.#$o = e.getOutlines();
    const { firstPoint: i } = this.#Yo;
    this.#Io = [(i[0] - this.x) / this.width, (i[1] - this.y) / this.height];
    const { lastPoint: s } = this.#$o;
    this.#Ro = [(s[0] - this.x) / this.width, (s[1] - this.y) / this.height];
  }
  #tl({ highlightOutlines: t, highlightId: e, clipPathId: i }) {
    if (
      ((this.#Yo = t),
      (this.#$o = t.getNewOutline(this.#bo / 2 + 1.5, 0.0025)),
      e >= 0)
    )
      ((this.#O = e),
        (this.#Wo = i),
        this.parent.drawLayer.finalizeDraw(e, {
          bbox: t.box,
          path: { d: t.toSVGPath() },
        }),
        (this.#Qo = this.parent.drawLayer.drawOutline(
          {
            rootClass: { highlightOutline: !0, free: !0 },
            bbox: this.#$o.box,
            path: { d: this.#$o.toSVGPath() },
          },
          !0,
        )));
    else if (this.parent) {
      const e = this.parent.viewport.rotation;
      (this.parent.drawLayer.updateProperties(this.#O, {
        bbox: en.#sl(this.#Yo.box, (e - this.rotation + 360) % 360),
        path: { d: t.toSVGPath() },
      }),
        this.parent.drawLayer.updateProperties(this.#Qo, {
          bbox: en.#sl(this.#$o.box, e),
          path: { d: this.#$o.toSVGPath() },
        }));
    }
    const [s, n, r, a] = t.box;
    switch (this.rotation) {
      case 0:
        ((this.x = s), (this.y = n), (this.width = r), (this.height = a));
        break;
      case 90: {
        const [t, e] = this.parentDimensions;
        ((this.x = n),
          (this.y = 1 - s),
          (this.width = (r * e) / t),
          (this.height = (a * t) / e));
        break;
      }
      case 180:
        ((this.x = 1 - s),
          (this.y = 1 - n),
          (this.width = r),
          (this.height = a));
        break;
      case 270: {
        const [t, e] = this.parentDimensions;
        ((this.x = 1 - n),
          (this.y = s),
          (this.width = (r * e) / t),
          (this.height = (a * t) / e));
        break;
      }
    }
    const { firstPoint: o } = t;
    this.#Io = [(o[0] - s) / r, (o[1] - n) / a];
    const { lastPoint: l } = this.#$o;
    this.#Ro = [(l[0] - s) / r, (l[1] - n) / a];
  }
  static initialize(t, e) {
    (Ut.initialize(t, e),
      (en._defaultColor ||=
        e.highlightColors?.values().next().value || "#fff066"));
  }
  static updateDefaultParams(t, e) {
    switch (t) {
      case h.HIGHLIGHT_COLOR:
        en._defaultColor = e;
        break;
      case h.HIGHLIGHT_THICKNESS:
        en._defaultThickness = e;
    }
  }
  translateInPage(t, e) {}
  get toolbarPosition() {
    return this.#Ro;
  }
  get commentButtonPosition() {
    return this.#Io;
  }
  updateParams(t, e) {
    switch (t) {
      case h.HIGHLIGHT_COLOR:
        this.#Ca(e);
        break;
      case h.HIGHLIGHT_THICKNESS:
        this.#nl(e);
    }
  }
  static get defaultPropertiesToUpdate() {
    return [
      [h.HIGHLIGHT_COLOR, en._defaultColor],
      [h.HIGHLIGHT_THICKNESS, en._defaultThickness],
    ];
  }
  get propertiesToUpdate() {
    return [
      [h.HIGHLIGHT_COLOR, this.color || en._defaultColor],
      [h.HIGHLIGHT_THICKNESS, this.#bo || en._defaultThickness],
      [h.HIGHLIGHT_FREE, this.#Jo],
    ];
  }
  onUpdatedColor() {
    (this.parent?.drawLayer.updateProperties(this.#O, {
      root: { fill: this.color, "fill-opacity": this.opacity },
    }),
      this.#f?.updateColor(this.color),
      super.onUpdatedColor());
  }
  #Ca(t) {
    const e = (t, e) => {
        ((this.color = t), (this.opacity = e), this.onUpdatedColor());
      },
      i = this.color,
      s = this.opacity;
    (this.addCommands({
      cmd: e.bind(this, t, en._defaultOpacity),
      undo: e.bind(this, i, s),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: h.HIGHLIGHT_COLOR,
      overwriteIfSameType: !0,
      keepUndo: !0,
    }),
      this._reportTelemetry(
        {
          action: "color_changed",
          color: this._uiManager.getNonHCMColorName(t),
        },
        !0,
      ));
  }
  #nl(t) {
    const e = this.#bo,
      i = (t) => {
        ((this.#bo = t), this.#rl(t));
      };
    (this.addCommands({
      cmd: i.bind(this, t),
      undo: i.bind(this, e),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: h.INK_THICKNESS,
      overwriteIfSameType: !0,
      keepUndo: !0,
    }),
      this._reportTelemetry({ action: "thickness_changed", thickness: t }, !0));
  }
  get toolbarButtons() {
    return this._uiManager.highlightColors
      ? [["colorPicker", (this.#f = new ls({ editor: this }))]]
      : super.toolbarButtons;
  }
  disableEditing() {
    (super.disableEditing(), this.div.classList.toggle("disabled", !0));
  }
  enableEditing() {
    (super.enableEditing(), this.div.classList.toggle("disabled", !1));
  }
  fixAndSetPosition() {
    return super.fixAndSetPosition(this.#al());
  }
  getBaseTranslation() {
    return [0, 0];
  }
  getRect(t, e) {
    return super.getRect(t, e, this.#al());
  }
  onceAdded(t) {
    (this.annotationElementId || this.parent.addUndoableEditor(this),
      t && this.div.focus());
  }
  remove() {
    (this.#ol(), this._reportTelemetry({ action: "deleted" }), super.remove());
  }
  rebuild() {
    this.parent &&
      (super.rebuild(),
      null !== this.div &&
        (this.#el(), this.isAttachedToDOM || this.parent.add(this)));
  }
  setParent(t) {
    let e = !1;
    (this.parent && !t
      ? this.#ol()
      : t &&
        (this.#el(t),
        (e = !this.parent && this.div?.classList.contains("selectedEditor"))),
      super.setParent(t),
      this.show(this._isVisible),
      e && this.select());
  }
  #rl(t) {
    this.#Jo &&
      (this.#tl({ highlightOutlines: this.#Yo.getNewOutline(t / 2) }),
      this.fixAndSetPosition(),
      this.setDims());
  }
  #ol() {
    null !== this.#O &&
      this.parent &&
      (this.parent.drawLayer.remove(this.#O),
      (this.#O = null),
      this.parent.drawLayer.remove(this.#Qo),
      (this.#Qo = null));
  }
  #el(t = this.parent) {
    null === this.#O &&
      (({ id: this.#O, clipPathId: this.#Wo } = t.drawLayer.draw(
        {
          bbox: this.#Yo.box,
          root: {
            viewBox: "0 0 1 1",
            fill: this.color,
            "fill-opacity": this.opacity,
          },
          rootClass: { highlight: !0, free: this.#Jo },
          path: { d: this.#Yo.toSVGPath() },
        },
        !1,
        !0,
      )),
      (this.#Qo = t.drawLayer.drawOutline(
        {
          rootClass: { highlightOutline: !0, free: this.#Jo },
          bbox: this.#$o.box,
          path: { d: this.#$o.toSVGPath() },
        },
        this.#Jo,
      )),
      this.#Ko && (this.#Ko.style.clipPath = this.#Wo));
  }
  static #sl([t, e, i, s], n) {
    switch (n) {
      case 90:
        return [1 - e - s, t, s, i];
      case 180:
        return [1 - t - i, 1 - e - s, i, s];
      case 270:
        return [e, 1 - t - i, s, i];
    }
    return [t, e, i, s];
  }
  rotate(t) {
    const { drawLayer: e } = this.parent;
    let i;
    (this.#Jo
      ? ((t = (t - this.rotation + 360) % 360), (i = en.#sl(this.#Yo.box, t)))
      : (i = en.#sl([this.x, this.y, this.width, this.height], t)),
      e.updateProperties(this.#O, {
        bbox: i,
        root: { "data-main-rotation": t },
      }),
      e.updateProperties(this.#Qo, {
        bbox: en.#sl(this.#$o.box, t),
        root: { "data-main-rotation": t },
      }));
  }
  render() {
    if (this.div) return this.div;
    const t = super.render();
    (this.#Te &&
      (t.setAttribute("aria-label", this.#Te), t.setAttribute("role", "mark")),
      this.#Jo
        ? t.classList.add("free")
        : this.div.addEventListener("keydown", this.#ll.bind(this), {
            signal: this._uiManager._signal,
          }));
    const e = (this.#Ko = document.createElement("div"));
    return (
      t.append(e),
      e.setAttribute("aria-hidden", "true"),
      (e.className = "internal"),
      (e.style.clipPath = this.#Wo),
      this.setDims(),
      Mt(this, this.#Ko, ["pointerover", "pointerleave"]),
      this.enableEditing(),
      t
    );
  }
  pointerover() {
    this.isSelected ||
      this.parent?.drawLayer.updateProperties(this.#Qo, {
        rootClass: { hovered: !0 },
      });
  }
  pointerleave() {
    this.isSelected ||
      this.parent?.drawLayer.updateProperties(this.#Qo, {
        rootClass: { hovered: !1 },
      });
  }
  #ll(t) {
    en._keyboardManager.exec(this, t);
  }
  _moveCaret(t) {
    switch ((this.parent.unselect(this), t)) {
      case 0:
      case 2:
        this.#hl(!0);
        break;
      case 1:
      case 3:
        this.#hl(!1);
    }
  }
  #hl(t) {
    if (!this.#jo) return;
    const e = window.getSelection();
    t ? e.setPosition(this.#jo, this.#Go) : e.setPosition(this.#Xo, this.#qo);
  }
  select() {
    (super.select(),
      this.#Qo &&
        this.parent?.drawLayer.updateProperties(this.#Qo, {
          rootClass: { hovered: !1, selected: !0 },
        }));
  }
  unselect() {
    (super.unselect(),
      this.#Qo &&
        (this.parent?.drawLayer.updateProperties(this.#Qo, {
          rootClass: { selected: !1 },
        }),
        this.#Jo || this.#hl(!1)));
  }
  get _mustFixPosition() {
    return !this.#Jo;
  }
  show(t = this._isVisible) {
    (super.show(t),
      this.parent &&
        (this.parent.drawLayer.updateProperties(this.#O, {
          rootClass: { hidden: !t },
        }),
        this.parent.drawLayer.updateProperties(this.#Qo, {
          rootClass: { hidden: !t },
        })));
  }
  #al() {
    return this.#Jo ? this.rotation : 0;
  }
  #cl() {
    if (this.#Jo) return null;
    const [t, e] = this.pageDimensions,
      [i, s] = this.pageTranslation,
      n = this.#Vo,
      r = new Float32Array(8 * n.length);
    let a = 0;
    for (const { x: o, y: l, width: h, height: c } of n) {
      const n = o * t + i,
        d = (1 - l) * e + s;
      ((r[a] = r[a + 4] = n),
        (r[a + 1] = r[a + 3] = d),
        (r[a + 2] = r[a + 6] = n + h * t),
        (r[a + 5] = r[a + 7] = d - c * e),
        (a += 8));
    }
    return r;
  }
  #dl(t) {
    return this.#Yo.serialize(t, this.#al());
  }
  static startHighlighting(t, e, { target: i, x: s, y: n }) {
    const { x: r, y: a, width: o, height: l } = i.getBoundingClientRect(),
      h = new AbortController(),
      c = t.combinedSignal(h),
      d = (e) => {
        (h.abort(), this.#ul(t, e));
      };
    (window.addEventListener("blur", d, { signal: c }),
      window.addEventListener("pointerup", d, { signal: c }),
      window.addEventListener("pointerdown", rt, {
        capture: !0,
        passive: !1,
        signal: c,
      }),
      window.addEventListener("contextmenu", nt, { signal: c }),
      i.addEventListener("pointermove", this.#pl.bind(this, t), { signal: c }),
      (this._freeHighlight = new Zs(
        { x: s, y: n },
        [r, a, o, l],
        t.scale,
        this._defaultThickness / 2,
        e,
        0.001,
      )),
      ({ id: this._freeHighlightId, clipPathId: this._freeHighlightClipId } =
        t.drawLayer.draw(
          {
            bbox: [0, 0, 1, 1],
            root: {
              viewBox: "0 0 1 1",
              fill: this._defaultColor,
              "fill-opacity": this._defaultOpacity,
            },
            rootClass: { highlight: !0, free: !0 },
            path: { d: this._freeHighlight.toSVGPath() },
          },
          !0,
          !0,
        )));
  }
  static #pl(t, e) {
    this._freeHighlight.add(e) &&
      t.drawLayer.updateProperties(this._freeHighlightId, {
        path: { d: this._freeHighlight.toSVGPath() },
      });
  }
  static #ul(t, e) {
    (this._freeHighlight.isEmpty()
      ? t.drawLayer.remove(this._freeHighlightId)
      : t.createAndAddNewEditor(e, !1, {
          highlightId: this._freeHighlightId,
          highlightOutlines: this._freeHighlight.getOutlines(),
          clipPathId: this._freeHighlightClipId,
          methodOfCreation: "main_toolbar",
        }),
      (this._freeHighlightId = -1),
      (this._freeHighlight = null),
      (this._freeHighlightClipId = ""));
  }
  static async deserialize(t, e, i) {
    let s = null;
    if (t instanceof Us) {
      const {
        data: {
          quadPoints: e,
          rect: i,
          rotation: n,
          id: r,
          color: a,
          opacity: o,
          popupRef: h,
          richText: c,
          contentsObj: d,
          creationDate: u,
          modificationDate: p,
        },
        parent: {
          page: { pageNumber: g },
        },
      } = t;
      s = t = {
        annotationType: l.HIGHLIGHT,
        color: Array.from(a),
        opacity: o,
        quadPoints: e,
        boxes: null,
        pageIndex: g - 1,
        rect: i.slice(0),
        rotation: n,
        annotationElementId: r,
        id: r,
        deleted: !1,
        popupRef: h,
        richText: c,
        comment: d?.str || null,
        creationDate: u,
        modificationDate: p,
      };
    } else if (t instanceof Ns) {
      const {
        data: {
          inkLists: e,
          rect: i,
          rotation: n,
          id: r,
          color: a,
          borderStyle: { rawWidth: o },
          popupRef: h,
          richText: c,
          contentsObj: d,
          creationDate: u,
          modificationDate: p,
        },
        parent: {
          page: { pageNumber: g },
        },
      } = t;
      s = t = {
        annotationType: l.HIGHLIGHT,
        color: Array.from(a),
        thickness: o,
        inkLists: e,
        boxes: null,
        pageIndex: g - 1,
        rect: i.slice(0),
        rotation: n,
        annotationElementId: r,
        id: r,
        deleted: !1,
        popupRef: h,
        richText: c,
        comment: d?.str || null,
        creationDate: u,
        modificationDate: p,
      };
    }
    const { color: n, quadPoints: r, inkLists: a, opacity: o } = t,
      h = await super.deserialize(t, e, i);
    ((h.color = F.makeHexColor(...n)),
      (h.opacity = o || 1),
      a && (h.#bo = t.thickness),
      (h._initialData = s),
      t.comment && h.setCommentData(t));
    const [c, d] = h.pageDimensions,
      [u, p] = h.pageTranslation;
    if (r) {
      const t = (h.#Vo = []);
      for (let e = 0; e < r.length; e += 8)
        t.push({
          x: (r[e] - u) / c,
          y: 1 - (r[e + 1] - p) / d,
          width: (r[e + 2] - r[e]) / c,
          height: (r[e + 1] - r[e + 5]) / d,
        });
      (h.#il(), h.#el(), h.rotate(h.rotation));
    } else if (a) {
      h.#Jo = !0;
      const t = a[0],
        i = { x: t[0] - u, y: d - (t[1] - p) },
        s = new Zs(i, [0, 0, c, d], 1, h.#bo / 2, !0, 0.001);
      for (let e = 0, a = t.length; e < a; e += 2)
        ((i.x = t[e] - u), (i.y = d - (t[e + 1] - p)), s.add(i));
      const { id: n, clipPathId: r } = e.drawLayer.draw(
        {
          bbox: [0, 0, 1, 1],
          root: {
            viewBox: "0 0 1 1",
            fill: h.color,
            "fill-opacity": h._defaultOpacity,
          },
          rootClass: { highlight: !0, free: !0 },
          path: { d: s.toSVGPath() },
        },
        !0,
        !0,
      );
      (h.#tl({
        highlightOutlines: s.getOutlines(),
        highlightId: n,
        clipPathId: r,
      }),
        h.#el(),
        h.rotate(h.parentRotation));
    }
    return h;
  }
  serialize(t = !1) {
    if (this.isEmpty() || t) return null;
    if (this.deleted) return this.serializeDeleted();
    const e = Ut._colorManager.convert(
        this._uiManager.getNonHCMColor(this.color),
      ),
      i = super.serialize(t);
    return (
      Object.assign(i, {
        color: e,
        opacity: this.opacity,
        thickness: this.#bo,
        quadPoints: this.#cl(),
        outlines: this.#dl(i.rect),
      }),
      this.addComment(i),
      this.annotationElementId && !this.#ro(i)
        ? null
        : ((i.id = this.annotationElementId), i)
    );
  }
  #ro(t) {
    const { color: e } = this._initialData;
    return this.hasEditedComment || t.color.some((t, i) => t !== e[i]);
  }
  renderAnnotationElement(t) {
    return this.deleted
      ? (t.hide(), null)
      : (t.updateEdited({ rect: this.getPDFRect(), popup: this.comment }),
        null);
  }
  static canCreateNewEmptyEditor() {
    return !1;
  }
}
class sn {
  #gl = Object.create(null);
  updateProperty(t, e) {
    ((this[t] = e), this.updateSVGProperty(t, e));
  }
  updateProperties(t) {
    if (t)
      for (const [e, i] of Object.entries(t))
        e.startsWith("_") || this.updateProperty(e, i);
  }
  updateSVGProperty(t, e) {
    this.#gl[t] = e;
  }
  toSVGProperties() {
    const t = this.#gl;
    return ((this.#gl = Object.create(null)), { root: t });
  }
  reset() {
    this.#gl = Object.create(null);
  }
  updateAll(t = this) {
    this.updateProperties(t);
  }
  clone() {
    y("Not implemented");
  }
}
class nn extends Ut {
  #ml = null;
  #fl;
  _colorPicker = null;
  _drawId = null;
  static _currentDrawId = -1;
  static _currentParent = null;
  static #bl = null;
  static #vl = null;
  static #yl = null;
  static _INNER_MARGIN = 3;
  constructor(t) {
    (super(t), (this.#fl = t.mustBeCommitted || !1), this._addOutlines(t));
  }
  onUpdatedColor() {
    (this._colorPicker?.update(this.color), super.onUpdatedColor());
  }
  _addOutlines(t) {
    t.drawOutlines && (this.#wl(t), this.#el());
  }
  #wl({ drawOutlines: t, drawId: e, drawingOptions: i }) {
    ((this.#ml = t),
      (this._drawingOptions ||= i),
      this.annotationElementId ||
        this._uiManager.a11yAlert(
          `pdfjs-editor-${this.editorType}-added-alert`,
        ),
      e >= 0
        ? ((this._drawId = e),
          this.parent.drawLayer.finalizeDraw(e, t.defaultProperties))
        : (this._drawId = this.#Al(t, this.parent)),
      this.#xl(t.box));
  }
  #Al(t, e) {
    const { id: i } = e.drawLayer.draw(
      nn._mergeSVGProperties(
        this._drawingOptions.toSVGProperties(),
        t.defaultSVGProperties,
      ),
      !1,
      !1,
    );
    return i;
  }
  static _mergeSVGProperties(t, e) {
    const i = new Set(Object.keys(t));
    for (const [s, n] of Object.entries(e))
      i.has(s) ? Object.assign(t[s], n) : (t[s] = n);
    return t;
  }
  static getDefaultDrawingOptions(t) {
    y("Not implemented");
  }
  static get typesMap() {
    y("Not implemented");
  }
  static get isDrawer() {
    return !0;
  }
  static get supportMultipleDrawings() {
    return !1;
  }
  static updateDefaultParams(t, e) {
    const i = this.typesMap.get(t);
    (i && this._defaultDrawingOptions.updateProperty(i, e),
      this._currentParent &&
        (nn.#bl.updateProperty(i, e),
        this._currentParent.drawLayer.updateProperties(
          this._currentDrawId,
          this._defaultDrawingOptions.toSVGProperties(),
        )));
  }
  updateParams(t, e) {
    const i = this.constructor.typesMap.get(t);
    i && this._updateProperty(t, i, e);
  }
  static get defaultPropertiesToUpdate() {
    const t = [],
      e = this._defaultDrawingOptions;
    for (const [i, s] of this.typesMap) t.push([i, e[s]]);
    return t;
  }
  get propertiesToUpdate() {
    const t = [],
      { _drawingOptions: e } = this;
    for (const [i, s] of this.constructor.typesMap) t.push([i, e[s]]);
    return t;
  }
  _updateProperty(t, e, i) {
    const s = this._drawingOptions,
      n = s[e],
      r = (i) => {
        s.updateProperty(e, i);
        const n = this.#ml.updateProperty(e, i);
        (n && this.#xl(n),
          this.parent?.drawLayer.updateProperties(
            this._drawId,
            s.toSVGProperties(),
          ),
          t === this.colorType && this.onUpdatedColor());
      };
    this.addCommands({
      cmd: r.bind(this, i),
      undo: r.bind(this, n),
      post: this._uiManager.updateUI.bind(this._uiManager, this),
      mustExec: !0,
      type: t,
      overwriteIfSameType: !0,
      keepUndo: !0,
    });
  }
  _onResizing() {
    this.parent?.drawLayer.updateProperties(
      this._drawId,
      nn._mergeSVGProperties(
        this.#ml.getPathResizingSVGProperties(this.#Sl()),
        { bbox: this.#El() },
      ),
    );
  }
  _onResized() {
    this.parent?.drawLayer.updateProperties(
      this._drawId,
      nn._mergeSVGProperties(this.#ml.getPathResizedSVGProperties(this.#Sl()), {
        bbox: this.#El(),
      }),
    );
  }
  _onTranslating(t, e) {
    this.parent?.drawLayer.updateProperties(this._drawId, { bbox: this.#El() });
  }
  _onTranslated() {
    this.parent?.drawLayer.updateProperties(
      this._drawId,
      nn._mergeSVGProperties(
        this.#ml.getPathTranslatedSVGProperties(
          this.#Sl(),
          this.parentDimensions,
        ),
        { bbox: this.#El() },
      ),
    );
  }
  _onStartDragging() {
    this.parent?.drawLayer.updateProperties(this._drawId, {
      rootClass: { moving: !0 },
    });
  }
  _onStopDragging() {
    this.parent?.drawLayer.updateProperties(this._drawId, {
      rootClass: { moving: !1 },
    });
  }
  commit() {
    (super.commit(), this.disableEditMode(), this.disableEditing());
  }
  disableEditing() {
    (super.disableEditing(), this.div.classList.toggle("disabled", !0));
  }
  enableEditing() {
    (super.enableEditing(), this.div.classList.toggle("disabled", !1));
  }
  getBaseTranslation() {
    return [0, 0];
  }
  get isResizable() {
    return !0;
  }
  onceAdded(t) {
    (this.annotationElementId || this.parent.addUndoableEditor(this),
      (this._isDraggable = !0),
      this.#fl &&
        ((this.#fl = !1),
        this.commit(),
        this.parent.setSelected(this),
        t && this.isOnScreen && this.div.focus()));
  }
  remove() {
    (this.#ol(), super.remove());
  }
  rebuild() {
    this.parent &&
      (super.rebuild(),
      null !== this.div &&
        (this.#el(),
        this.#xl(this.#ml.box),
        this.isAttachedToDOM || this.parent.add(this)));
  }
  setParent(t) {
    let e = !1;
    (this.parent && !t
      ? (this._uiManager.removeShouldRescale(this), this.#ol())
      : t &&
        (this._uiManager.addShouldRescale(this),
        this.#el(t),
        (e = !this.parent && this.div?.classList.contains("selectedEditor"))),
      super.setParent(t),
      e && this.select());
  }
  #ol() {
    null !== this._drawId &&
      this.parent &&
      (this.parent.drawLayer.remove(this._drawId),
      (this._drawId = null),
      this._drawingOptions.reset());
  }
  #el(t = this.parent) {
    (null !== this._drawId && this.parent === t) ||
      (null === this._drawId
        ? (this._drawingOptions.updateAll(),
          (this._drawId = this.#Al(this.#ml, t)))
        : this.parent.drawLayer.updateParent(this._drawId, t.drawLayer));
  }
  #Cl([t, e, i, s]) {
    const {
      parentDimensions: [n, r],
      rotation: a,
    } = this;
    switch (a) {
      case 90:
        return [e, 1 - t, i * (r / n), s * (n / r)];
      case 180:
        return [1 - t, 1 - e, i, s];
      case 270:
        return [1 - e, t, i * (r / n), s * (n / r)];
      default:
        return [t, e, i, s];
    }
  }
  #Sl() {
    const {
      x: t,
      y: e,
      width: i,
      height: s,
      parentDimensions: [n, r],
      rotation: a,
    } = this;
    switch (a) {
      case 90:
        return [1 - e, t, i * (n / r), s * (r / n)];
      case 180:
        return [1 - t, 1 - e, i, s];
      case 270:
        return [e, 1 - t, i * (n / r), s * (r / n)];
      default:
        return [t, e, i, s];
    }
  }
  #xl(t) {
    (([this.x, this.y, this.width, this.height] = this.#Cl(t)),
      this.div && (this.fixAndSetPosition(), this.setDims()),
      this._onResized());
  }
  #El() {
    const {
      x: t,
      y: e,
      width: i,
      height: s,
      rotation: n,
      parentRotation: r,
      parentDimensions: [a, o],
    } = this;
    switch ((4 * n + r) / 90) {
      case 1:
        return [1 - e - s, t, s, i];
      case 2:
        return [1 - t - i, 1 - e - s, i, s];
      case 3:
        return [e, 1 - t - i, s, i];
      case 4:
        return [t, e - i * (a / o), s * (o / a), i * (a / o)];
      case 5:
        return [1 - e, t, i * (a / o), s * (o / a)];
      case 6:
        return [1 - t - s * (o / a), 1 - e, s * (o / a), i * (a / o)];
      case 7:
        return [e - i * (a / o), 1 - t - s * (o / a), i * (a / o), s * (o / a)];
      case 8:
        return [t - i, e - s, i, s];
      case 9:
        return [1 - e, t - i, s, i];
      case 10:
        return [1 - t, 1 - e, i, s];
      case 11:
        return [e - s, 1 - t, s, i];
      case 12:
        return [t - s * (o / a), e, s * (o / a), i * (a / o)];
      case 13:
        return [1 - e - i * (a / o), t - s * (o / a), i * (a / o), s * (o / a)];
      case 14:
        return [1 - t, 1 - e - i * (a / o), s * (o / a), i * (a / o)];
      case 15:
        return [e, 1 - t, i * (a / o), s * (o / a)];
      default:
        return [t, e, i, s];
    }
  }
  rotate() {
    this.parent &&
      this.parent.drawLayer.updateProperties(
        this._drawId,
        nn._mergeSVGProperties(
          { bbox: this.#El() },
          this.#ml.updateRotation(
            (this.parentRotation - this.rotation + 360) % 360,
          ),
        ),
      );
  }
  onScaleChanging() {
    this.parent &&
      this.#xl(
        this.#ml.updateParentDimensions(
          this.parentDimensions,
          this.parent.scale,
        ),
      );
  }
  static onScaleChangingWhenDrawing() {}
  render() {
    if (this.div) return this.div;
    let t, e;
    this._isCopy && ((t = this.x), (e = this.y));
    const i = super.render();
    i.classList.add("draw");
    const s = document.createElement("div");
    return (
      i.append(s),
      s.setAttribute("aria-hidden", "true"),
      (s.className = "internal"),
      this.setDims(),
      this._uiManager.addShouldRescale(this),
      this.disableEditing(),
      this._isCopy && this._moveAfterPaste(t, e),
      i
    );
  }
  static createDrawerInstance(t, e, i, s, n) {
    y("Not implemented");
  }
  static startDrawing(t, e, i, s) {
    const {
      target: n,
      offsetX: r,
      offsetY: a,
      pointerId: o,
      pointerType: l,
    } = s;
    if (Dt.isInitializedAndDifferentPointerType(l)) return;
    const {
        viewport: { rotation: h },
      } = t,
      { width: c, height: d } = n.getBoundingClientRect(),
      u = (nn.#vl = new AbortController()),
      p = t.combinedSignal(u);
    (Dt.setPointer(l, o),
      window.addEventListener(
        "pointerup",
        (t) => {
          Dt.isSamePointerIdOrRemove(t.pointerId) && this._endDraw(t);
        },
        { signal: p },
      ),
      window.addEventListener(
        "pointercancel",
        (t) => {
          Dt.isSamePointerIdOrRemove(t.pointerId) &&
            this._currentParent.endDrawingSession();
        },
        { signal: p },
      ),
      window.addEventListener(
        "pointerdown",
        (t) => {
          Dt.isSamePointerType(t.pointerType) &&
            (Dt.initializeAndAddPointerId(t.pointerId),
            nn.#bl.isCancellable() &&
              (nn.#bl.removeLastElement(),
              nn.#bl.isEmpty()
                ? this._currentParent.endDrawingSession(!0)
                : this._endDraw(null)));
        },
        { capture: !0, passive: !1, signal: p },
      ),
      window.addEventListener("contextmenu", nt, { signal: p }),
      n.addEventListener("pointermove", this._drawMove.bind(this), {
        signal: p,
      }),
      n.addEventListener(
        "touchmove",
        (t) => {
          Dt.isSameTimeStamp(t.timeStamp) && rt(t);
        },
        { signal: p },
      ),
      t.toggleDrawing(),
      e._editorUndoBar?.hide(),
      nn.#bl
        ? t.drawLayer.updateProperties(
            this._currentDrawId,
            nn.#bl.startNew(r, a, c, d, h),
          )
        : (e.updateUIForDefaultProperties(this),
          (nn.#bl = this.createDrawerInstance(r, a, c, d, h)),
          (nn.#yl = this.getDefaultDrawingOptions()),
          (this._currentParent = t),
          ({ id: this._currentDrawId } = t.drawLayer.draw(
            this._mergeSVGProperties(
              nn.#yl.toSVGProperties(),
              nn.#bl.defaultSVGProperties,
            ),
            !0,
            !1,
          ))));
  }
  static _drawMove(t) {
    if ((Dt.isSameTimeStamp(t.timeStamp), !nn.#bl)) return;
    const { offsetX: e, offsetY: i, pointerId: s } = t;
    Dt.isSamePointerId(s) &&
      (Dt.isUsingMultiplePointers()
        ? this._endDraw(t)
        : (this._currentParent.drawLayer.updateProperties(
            this._currentDrawId,
            nn.#bl.add(e, i),
          ),
          Dt.setTimeStamp(t.timeStamp),
          rt(t)));
  }
  static _cleanup(t) {
    (t &&
      ((this._currentDrawId = -1),
      (this._currentParent = null),
      (nn.#bl = null),
      (nn.#yl = null),
      Dt.clearTimeStamp()),
      nn.#vl && (nn.#vl.abort(), (nn.#vl = null), Dt.clearPointerIds()));
  }
  static _endDraw(t) {
    const e = this._currentParent;
    if (e) {
      if (
        (e.toggleDrawing(!0),
        this._cleanup(!1),
        t?.target === e.div &&
          e.drawLayer.updateProperties(
            this._currentDrawId,
            nn.#bl.end(t.offsetX, t.offsetY),
          ),
        this.supportMultipleDrawings)
      ) {
        const t = nn.#bl,
          i = this._currentDrawId,
          s = t.getLastElement();
        return void e.addCommands({
          cmd: () => {
            e.drawLayer.updateProperties(i, t.setLastElement(s));
          },
          undo: () => {
            e.drawLayer.updateProperties(i, t.removeLastElement());
          },
          mustExec: !1,
          type: h.DRAW_STEP,
        });
      }
      this.endDrawing(!1);
    }
  }
  static endDrawing(t) {
    const e = this._currentParent;
    if (!e) return null;
    if (
      (e.toggleDrawing(!0), e.cleanUndoStack(h.DRAW_STEP), !nn.#bl.isEmpty())
    ) {
      const {
          pageDimensions: [i, s],
          scale: n,
        } = e,
        r = e.createAndAddNewEditor({ offsetX: 0, offsetY: 0 }, !1, {
          drawId: this._currentDrawId,
          drawOutlines: nn.#bl.getOutlines(i * n, s * n, n, this._INNER_MARGIN),
          drawingOptions: nn.#yl,
          mustBeCommitted: !t,
        });
      return (this._cleanup(!0), r);
    }
    return (e.drawLayer.remove(this._currentDrawId), this._cleanup(!0), null);
  }
  createDrawingOptions(t) {}
  static deserializeDraw(t, e, i, s, n, r) {
    y("Not implemented");
  }
  static async deserialize(t, e, i) {
    const {
        rawDims: { pageWidth: s, pageHeight: n, pageX: r, pageY: a },
      } = e.viewport,
      o = this.deserializeDraw(r, a, s, n, this._INNER_MARGIN, t),
      l = await super.deserialize(t, e, i);
    return (
      l.createDrawingOptions(t),
      l.#wl({ drawOutlines: o }),
      l.#el(),
      l.onScaleChanging(),
      l.rotate(),
      l
    );
  }
  serializeDraw(t) {
    const [e, i] = this.pageTranslation,
      [s, n] = this.pageDimensions;
    return this.#ml.serialize([e, i, s, n], t);
  }
  renderAnnotationElement(t) {
    return (t.updateEdited({ rect: this.getPDFRect() }), null);
  }
  static canCreateNewEmptyEditor() {
    return !1;
  }
}
class rn {
  #do = new Float64Array(6);
  #Ia;
  #_l;
  #On;
  #bo;
  #vo;
  #Tl = "";
  #Ml = 0;
  #Ho = new an();
  #Dl;
  #Pl;
  constructor(t, e, i, s, n, r) {
    ((this.#Dl = i),
      (this.#Pl = s),
      (this.#On = n),
      (this.#bo = r),
      ([t, e] = this.#kl(t, e)));
    const a = (this.#Ia = [NaN, NaN, NaN, NaN, t, e]);
    ((this.#vo = [t, e]),
      (this.#_l = [{ line: a, points: this.#vo }]),
      this.#do.set(a, 0));
  }
  updateProperty(t, e) {
    "stroke-width" === t && (this.#bo = e);
  }
  #kl(t, e) {
    return qs._normalizePoint(t, e, this.#Dl, this.#Pl, this.#On);
  }
  isEmpty() {
    return !this.#_l || 0 === this.#_l.length;
  }
  isCancellable() {
    return this.#vo.length <= 10;
  }
  add(t, e) {
    [t, e] = this.#kl(t, e);
    const [i, s, n, r] = this.#do.subarray(2, 6),
      a = t - n,
      o = e - r;
    return Math.hypot(this.#Dl * a, this.#Pl * o) <= 2
      ? null
      : (this.#vo.push(t, e),
        isNaN(i)
          ? (this.#do.set([n, r, t, e], 2),
            this.#Ia.push(NaN, NaN, NaN, NaN, t, e),
            { path: { d: this.toSVGPath() } })
          : (isNaN(this.#do[0]) && this.#Ia.splice(6, 6),
            this.#do.set([i, s, n, r, t, e], 0),
            this.#Ia.push(...qs.createBezierPoints(i, s, n, r, t, e)),
            { path: { d: this.toSVGPath() } }));
  }
  end(t, e) {
    return (
      this.add(t, e) ||
      (2 === this.#vo.length ? { path: { d: this.toSVGPath() } } : null)
    );
  }
  startNew(t, e, i, s, n) {
    ((this.#Dl = i), (this.#Pl = s), (this.#On = n), ([t, e] = this.#kl(t, e)));
    const r = (this.#Ia = [NaN, NaN, NaN, NaN, t, e]);
    this.#vo = [t, e];
    const a = this.#_l.at(-1);
    return (
      a &&
        ((a.line = new Float32Array(a.line)),
        (a.points = new Float32Array(a.points))),
      this.#_l.push({ line: r, points: this.#vo }),
      this.#do.set(r, 0),
      (this.#Ml = 0),
      this.toSVGPath(),
      null
    );
  }
  getLastElement() {
    return this.#_l.at(-1);
  }
  setLastElement(t) {
    return this.#_l
      ? (this.#_l.push(t),
        (this.#Ia = t.line),
        (this.#vo = t.points),
        (this.#Ml = 0),
        { path: { d: this.toSVGPath() } })
      : this.#Ho.setLastElement(t);
  }
  removeLastElement() {
    if (!this.#_l) return this.#Ho.removeLastElement();
    (this.#_l.pop(), (this.#Tl = ""));
    for (let t = 0, e = this.#_l.length; t < e; t++) {
      const { line: e, points: i } = this.#_l[t];
      ((this.#Ia = e), (this.#vo = i), (this.#Ml = 0), this.toSVGPath());
    }
    return { path: { d: this.#Tl } };
  }
  toSVGPath() {
    const t = qs.svgRound(this.#Ia[4]),
      e = qs.svgRound(this.#Ia[5]);
    if (2 === this.#vo.length)
      return ((this.#Tl = `${this.#Tl} M ${t} ${e} Z`), this.#Tl);
    if (this.#vo.length <= 6) {
      const i = this.#Tl.lastIndexOf("M");
      ((this.#Tl = `${this.#Tl.slice(0, i)} M ${t} ${e}`), (this.#Ml = 6));
    }
    if (4 === this.#vo.length) {
      const t = qs.svgRound(this.#Ia[10]),
        e = qs.svgRound(this.#Ia[11]);
      return (
        (this.#Tl = `${this.#Tl} L ${t} ${e}`),
        (this.#Ml = 12),
        this.#Tl
      );
    }
    const i = [];
    0 === this.#Ml && (i.push(`M ${t} ${e}`), (this.#Ml = 6));
    for (let s = this.#Ml, n = this.#Ia.length; s < n; s += 6) {
      const [t, e, n, r, a, o] = this.#Ia.slice(s, s + 6).map(qs.svgRound);
      i.push(`C${t} ${e} ${n} ${r} ${a} ${o}`);
    }
    return ((this.#Tl += i.join(" ")), (this.#Ml = this.#Ia.length), this.#Tl);
  }
  getOutlines(t, e, i, s) {
    const n = this.#_l.at(-1);
    return (
      (n.line = new Float32Array(n.line)),
      (n.points = new Float32Array(n.points)),
      this.#Ho.build(this.#_l, t, e, i, this.#On, this.#bo, s),
      (this.#do = null),
      (this.#Ia = null),
      (this.#_l = null),
      (this.#Tl = null),
      this.#Ho
    );
  }
  get defaultSVGProperties() {
    return {
      root: { viewBox: "0 0 10000 10000" },
      rootClass: { draw: !0 },
      bbox: [0, 0, 1, 1],
    };
  }
}
class an extends qs {
  #Do;
  #Il = 0;
  #lo;
  #_l;
  #Dl;
  #Pl;
  #Rl;
  #On;
  #bo;
  build(t, e, i, s, n, r, a) {
    ((this.#Dl = e),
      (this.#Pl = i),
      (this.#Rl = s),
      (this.#On = n),
      (this.#bo = r),
      (this.#lo = a ?? 0),
      (this.#_l = t),
      this.#Bl());
  }
  get thickness() {
    return this.#bo;
  }
  setLastElement(t) {
    return (this.#_l.push(t), { path: { d: this.toSVGPath() } });
  }
  removeLastElement() {
    return (this.#_l.pop(), { path: { d: this.toSVGPath() } });
  }
  toSVGPath() {
    const t = [];
    for (const { line: e } of this.#_l)
      if (
        (t.push(`M${qs.svgRound(e[4])} ${qs.svgRound(e[5])}`), 6 !== e.length)
      )
        if (12 === e.length && isNaN(e[6]))
          t.push(`L${qs.svgRound(e[10])} ${qs.svgRound(e[11])}`);
        else
          for (let i = 6, s = e.length; i < s; i += 6) {
            const [s, n, r, a, o, l] = e.subarray(i, i + 6).map(qs.svgRound);
            t.push(`C${s} ${n} ${r} ${a} ${o} ${l}`);
          }
      else t.push("Z");
    return t.join("");
  }
  serialize([t, e, i, s], n) {
    const r = [],
      a = [],
      [o, l, h, c] = this.#Fl();
    let d, u, p, g, m, f, b, v, y;
    switch (this.#On) {
      case 0:
        ((y = qs._rescale),
          (d = t),
          (u = e + s),
          (p = i),
          (g = -s),
          (m = t + o * i),
          (f = e + (1 - l - c) * s),
          (b = t + (o + h) * i),
          (v = e + (1 - l) * s));
        break;
      case 90:
        ((y = qs._rescaleAndSwap),
          (d = t),
          (u = e),
          (p = i),
          (g = s),
          (m = t + l * i),
          (f = e + o * s),
          (b = t + (l + c) * i),
          (v = e + (o + h) * s));
        break;
      case 180:
        ((y = qs._rescale),
          (d = t + i),
          (u = e),
          (p = -i),
          (g = s),
          (m = t + (1 - o - h) * i),
          (f = e + l * s),
          (b = t + (1 - o) * i),
          (v = e + (l + c) * s));
        break;
      case 270:
        ((y = qs._rescaleAndSwap),
          (d = t + i),
          (u = e + s),
          (p = -i),
          (g = -s),
          (m = t + (1 - l - c) * i),
          (f = e + (1 - o - h) * s),
          (b = t + (1 - l) * i),
          (v = e + (1 - o) * s));
    }
    for (const { line: w, points: A } of this.#_l)
      (r.push(y(w, d, u, p, g, n ? new Array(w.length) : null)),
        a.push(y(A, d, u, p, g, n ? new Array(A.length) : null)));
    return { lines: r, points: a, rect: [m, f, b, v] };
  }
  static deserialize(
    t,
    e,
    i,
    s,
    n,
    { paths: { lines: r, points: a }, rotation: o, thickness: l },
  ) {
    const h = [];
    let c, d, u, p, g;
    switch (o) {
      case 0:
        ((g = qs._rescale),
          (c = -t / i),
          (d = e / s + 1),
          (u = 1 / i),
          (p = -1 / s));
        break;
      case 90:
        ((g = qs._rescaleAndSwap),
          (c = -e / s),
          (d = -t / i),
          (u = 1 / s),
          (p = 1 / i));
        break;
      case 180:
        ((g = qs._rescale),
          (c = t / i + 1),
          (d = -e / s),
          (u = -1 / i),
          (p = 1 / s));
        break;
      case 270:
        ((g = qs._rescaleAndSwap),
          (c = e / s + 1),
          (d = t / i + 1),
          (u = -1 / s),
          (p = -1 / i));
    }
    if (!r) {
      r = [];
      for (const t of a) {
        const e = t.length;
        if (2 === e) {
          r.push(new Float32Array([NaN, NaN, NaN, NaN, t[0], t[1]]));
          continue;
        }
        if (4 === e) {
          r.push(
            new Float32Array([
              NaN,
              NaN,
              NaN,
              NaN,
              t[0],
              t[1],
              NaN,
              NaN,
              NaN,
              NaN,
              t[2],
              t[3],
            ]),
          );
          continue;
        }
        const i = new Float32Array(3 * (e - 2));
        r.push(i);
        let [s, n, a, o] = t.subarray(0, 4);
        i.set([NaN, NaN, NaN, NaN, s, n], 0);
        for (let r = 4; r < e; r += 2) {
          const e = t[r],
            l = t[r + 1];
          (i.set(qs.createBezierPoints(s, n, a, o, e, l), 3 * (r - 2)),
            ([s, n, a, o] = [a, o, e, l]));
        }
      }
    }
    for (let f = 0, b = r.length; f < b; f++)
      h.push({
        line: g(
          r[f].map((t) => t ?? NaN),
          c,
          d,
          u,
          p,
        ),
        points: g(
          a[f].map((t) => t ?? NaN),
          c,
          d,
          u,
          p,
        ),
      });
    const m = new this.prototype.constructor();
    return (m.build(h, i, s, 1, o, l, n), m);
  }
  #Ll(t = this.#bo) {
    const e = this.#lo + (t / 2) * this.#Rl;
    return this.#On % 180 == 0
      ? [e / this.#Dl, e / this.#Pl]
      : [e / this.#Pl, e / this.#Dl];
  }
  #Fl() {
    const [t, e, i, s] = this.#Do,
      [n, r] = this.#Ll(0);
    return [t + n, e + r, i - 2 * n, s - 2 * r];
  }
  #Bl() {
    const t = (this.#Do = new Float32Array([1 / 0, 1 / 0, -1 / 0, -1 / 0]));
    for (const { line: s } of this.#_l) {
      if (s.length <= 12) {
        for (let e = 4, i = s.length; e < i; e += 6)
          F.pointBoundingBox(s[e], s[e + 1], t);
        continue;
      }
      let e = s[4],
        i = s[5];
      for (let n = 6, r = s.length; n < r; n += 6) {
        const [r, a, o, l, h, c] = s.subarray(n, n + 6);
        (F.bezierBoundingBox(e, i, r, a, o, l, h, c, t), (e = h), (i = c));
      }
    }
    const [e, i] = this.#Ll();
    ((t[0] = V(t[0] - e, 0, 1)),
      (t[1] = V(t[1] - i, 0, 1)),
      (t[2] = V(t[2] + e, 0, 1)),
      (t[3] = V(t[3] + i, 0, 1)),
      (t[2] -= t[0]),
      (t[3] -= t[1]));
  }
  get box() {
    return this.#Do;
  }
  updateProperty(t, e) {
    return "stroke-width" === t ? this.#nl(e) : null;
  }
  #nl(t) {
    const [e, i] = this.#Ll();
    this.#bo = t;
    const [s, n] = this.#Ll(),
      [r, a] = [s - e, n - i],
      o = this.#Do;
    return ((o[0] -= r), (o[1] -= a), (o[2] += 2 * r), (o[3] += 2 * a), o);
  }
  updateParentDimensions([t, e], i) {
    const [s, n] = this.#Ll();
    ((this.#Dl = t), (this.#Pl = e), (this.#Rl = i));
    const [r, a] = this.#Ll(),
      o = r - s,
      l = a - n,
      h = this.#Do;
    return ((h[0] -= o), (h[1] -= l), (h[2] += 2 * o), (h[3] += 2 * l), h);
  }
  updateRotation(t) {
    return ((this.#Il = t), { path: { transform: this.rotationTransform } });
  }
  get viewBox() {
    return this.#Do.map(qs.svgRound).join(" ");
  }
  get defaultProperties() {
    const [t, e] = this.#Do;
    return {
      root: { viewBox: this.viewBox },
      path: { "transform-origin": `${qs.svgRound(t)} ${qs.svgRound(e)}` },
    };
  }
  get rotationTransform() {
    const [, , t, e] = this.#Do;
    let i = 0,
      s = 0,
      n = 0,
      r = 0,
      a = 0,
      o = 0;
    switch (this.#Il) {
      case 90:
        ((s = e / t), (n = -t / e), (a = t));
        break;
      case 180:
        ((i = -1), (r = -1), (a = t), (o = e));
        break;
      case 270:
        ((s = -e / t), (n = t / e), (o = e));
        break;
      default:
        return "";
    }
    return `matrix(${i} ${s} ${n} ${r} ${qs.svgRound(a)} ${qs.svgRound(o)})`;
  }
  getPathResizingSVGProperties([t, e, i, s]) {
    const [n, r] = this.#Ll(),
      [a, o, l, h] = this.#Do;
    if (Math.abs(l - n) <= qs.PRECISION || Math.abs(h - r) <= qs.PRECISION) {
      const n = t + i / 2 - (a + l / 2),
        r = e + s / 2 - (o + h / 2);
      return {
        path: {
          "transform-origin": `${qs.svgRound(t)} ${qs.svgRound(e)}`,
          transform: `${this.rotationTransform} translate(${n} ${r})`,
        },
      };
    }
    const c = (i - 2 * n) / (l - 2 * n),
      d = (s - 2 * r) / (h - 2 * r),
      u = l / i,
      p = h / s;
    return {
      path: {
        "transform-origin": `${qs.svgRound(a)} ${qs.svgRound(o)}`,
        transform: `${this.rotationTransform} scale(${u} ${p}) translate(${qs.svgRound(n)} ${qs.svgRound(r)}) scale(${c} ${d}) translate(${qs.svgRound(-n)} ${qs.svgRound(-r)})`,
      },
    };
  }
  getPathResizedSVGProperties([t, e, i, s]) {
    const [n, r] = this.#Ll(),
      a = this.#Do,
      [o, l, h, c] = a;
    if (
      ((a[0] = t),
      (a[1] = e),
      (a[2] = i),
      (a[3] = s),
      Math.abs(h - n) <= qs.PRECISION || Math.abs(c - r) <= qs.PRECISION)
    ) {
      const n = t + i / 2 - (o + h / 2),
        r = e + s / 2 - (l + c / 2);
      for (const { line: t, points: e } of this.#_l)
        (qs._translate(t, n, r, t), qs._translate(e, n, r, e));
      return {
        root: { viewBox: this.viewBox },
        path: {
          "transform-origin": `${qs.svgRound(t)} ${qs.svgRound(e)}`,
          transform: this.rotationTransform || null,
          d: this.toSVGPath(),
        },
      };
    }
    const d = (i - 2 * n) / (h - 2 * n),
      u = (s - 2 * r) / (c - 2 * r),
      p = -d * (o + n) + t + n,
      g = -u * (l + r) + e + r;
    if (1 !== d || 1 !== u || 0 !== p || 0 !== g)
      for (const { line: m, points: f } of this.#_l)
        (qs._rescale(m, p, g, d, u, m), qs._rescale(f, p, g, d, u, f));
    return {
      root: { viewBox: this.viewBox },
      path: {
        "transform-origin": `${qs.svgRound(t)} ${qs.svgRound(e)}`,
        transform: this.rotationTransform || null,
        d: this.toSVGPath(),
      },
    };
  }
  getPathTranslatedSVGProperties([t, e], i) {
    const [s, n] = i,
      r = this.#Do,
      a = t - r[0],
      o = e - r[1];
    if (this.#Dl === s && this.#Pl === n)
      for (const { line: l, points: h } of this.#_l)
        (qs._translate(l, a, o, l), qs._translate(h, a, o, h));
    else {
      const t = this.#Dl / s,
        e = this.#Pl / n;
      ((this.#Dl = s), (this.#Pl = n));
      for (const { line: i, points: s } of this.#_l)
        (qs._rescale(i, a, o, t, e, i), qs._rescale(s, a, o, t, e, s));
      ((r[2] *= t), (r[3] *= e));
    }
    return (
      (r[0] = t),
      (r[1] = e),
      {
        root: { viewBox: this.viewBox },
        path: {
          d: this.toSVGPath(),
          "transform-origin": `${qs.svgRound(t)} ${qs.svgRound(e)}`,
        },
      }
    );
  }
  get defaultSVGProperties() {
    const t = this.#Do;
    return {
      root: { viewBox: this.viewBox },
      rootClass: { draw: !0 },
      path: {
        d: this.toSVGPath(),
        "transform-origin": `${qs.svgRound(t[0])} ${qs.svgRound(t[1])}`,
        transform: this.rotationTransform || null,
      },
      bbox: t,
    };
  }
}
class on extends sn {
  constructor(t) {
    (super(),
      (this._viewParameters = t),
      super.updateProperties({
        fill: "none",
        stroke: Ut._defaultLineColor,
        "stroke-opacity": 1,
        "stroke-width": 1,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-miterlimit": 10,
      }));
  }
  updateSVGProperty(t, e) {
    ("stroke-width" === t &&
      ((e ??= this["stroke-width"]), (e *= this._viewParameters.realScale)),
      super.updateSVGProperty(t, e));
  }
  clone() {
    const t = new on(this._viewParameters);
    return (t.updateAll(this), t);
  }
}
class ln extends nn {
  static _type = "ink";
  static _editorType = l.INK;
  static _defaultDrawingOptions = null;
  constructor(t) {
    (super({ ...t, name: "inkEditor" }),
      (this._willKeepAspectRatio = !0),
      (this.defaultL10nId = "pdfjs-editor-ink-editor"));
  }
  static initialize(t, e) {
    (Ut.initialize(t, e),
      (this._defaultDrawingOptions = new on(e.viewParameters)));
  }
  static getDefaultDrawingOptions(t) {
    const e = this._defaultDrawingOptions.clone();
    return (e.updateProperties(t), e);
  }
  static get supportMultipleDrawings() {
    return !0;
  }
  static get typesMap() {
    return E(
      this,
      "typesMap",
      new Map([
        [h.INK_THICKNESS, "stroke-width"],
        [h.INK_COLOR, "stroke"],
        [h.INK_OPACITY, "stroke-opacity"],
      ]),
    );
  }
  static createDrawerInstance(t, e, i, s, n) {
    return new rn(t, e, i, s, n, this._defaultDrawingOptions["stroke-width"]);
  }
  static deserializeDraw(t, e, i, s, n, r) {
    return an.deserialize(t, e, i, s, n, r);
  }
  static async deserialize(t, e, i) {
    let s = null;
    if (t instanceof Ns) {
      const {
        data: {
          inkLists: e,
          rect: i,
          rotation: n,
          id: r,
          color: a,
          opacity: o,
          borderStyle: { rawWidth: h },
          popupRef: c,
          richText: d,
          contentsObj: u,
          creationDate: p,
          modificationDate: g,
        },
        parent: {
          page: { pageNumber: m },
        },
      } = t;
      s = t = {
        annotationType: l.INK,
        color: Array.from(a),
        thickness: h,
        opacity: o,
        paths: { points: e },
        boxes: null,
        pageIndex: m - 1,
        rect: i.slice(0),
        rotation: n,
        annotationElementId: r,
        id: r,
        deleted: !1,
        popupRef: c,
        richText: d,
        comment: u?.str || null,
        creationDate: p,
        modificationDate: g,
      };
    }
    const n = await super.deserialize(t, e, i);
    return ((n._initialData = s), t.comment && n.setCommentData(t), n);
  }
  get toolbarButtons() {
    return (
      (this._colorPicker ||= new hs(this)),
      [["colorPicker", this._colorPicker]]
    );
  }
  get colorType() {
    return h.INK_COLOR;
  }
  get color() {
    return this._drawingOptions.stroke;
  }
  get opacity() {
    return this._drawingOptions["stroke-opacity"];
  }
  onScaleChanging() {
    if (!this.parent) return;
    super.onScaleChanging();
    const { _drawId: t, _drawingOptions: e, parent: i } = this;
    (e.updateSVGProperty("stroke-width"),
      i.drawLayer.updateProperties(t, e.toSVGProperties()));
  }
  static onScaleChangingWhenDrawing() {
    const t = this._currentParent;
    t &&
      (super.onScaleChangingWhenDrawing(),
      this._defaultDrawingOptions.updateSVGProperty("stroke-width"),
      t.drawLayer.updateProperties(
        this._currentDrawId,
        this._defaultDrawingOptions.toSVGProperties(),
      ));
  }
  createDrawingOptions({ color: t, thickness: e, opacity: i }) {
    this._drawingOptions = ln.getDefaultDrawingOptions({
      stroke: F.makeHexColor(...t),
      "stroke-width": e,
      "stroke-opacity": i,
    });
  }
  serialize(t = !1) {
    if (this.isEmpty()) return null;
    if (this.deleted) return this.serializeDeleted();
    const { lines: e, points: i } = this.serializeDraw(t),
      {
        _drawingOptions: { stroke: s, "stroke-opacity": n, "stroke-width": r },
      } = this,
      a = Object.assign(super.serialize(t), {
        color: Ut._colorManager.convert(s),
        opacity: n,
        thickness: r,
        paths: { lines: e, points: i },
      });
    return (
      this.addComment(a),
      t
        ? ((a.isCopy = !0), a)
        : this.annotationElementId && !this.#ro(a)
          ? null
          : ((a.id = this.annotationElementId), a)
    );
  }
  #ro(t) {
    const {
      color: e,
      thickness: i,
      opacity: s,
      pageIndex: n,
    } = this._initialData;
    return (
      this.hasEditedComment ||
      this._hasBeenMoved ||
      this._hasBeenResized ||
      t.color.some((t, i) => t !== e[i]) ||
      t.thickness !== i ||
      t.opacity !== s ||
      t.pageIndex !== n
    );
  }
  renderAnnotationElement(t) {
    if (this.deleted) return (t.hide(), null);
    const { points: e, rect: i } = this.serializeDraw(!1);
    return (
      t.updateEdited({
        rect: i,
        thickness: this._drawingOptions["stroke-width"],
        points: e,
        popup: this.comment,
      }),
      null
    );
  }
}
class hn extends an {
  toSVGPath() {
    let t = super.toSVGPath();
    return (t.endsWith("Z") || (t += "Z"), t);
  }
}
i(5213);
class cn {
  static #Ol = { maxDim: 512, sigmaSFactor: 0.02, sigmaR: 25, kernelSize: 16 };
  static #Nl(t, e, i, s) {
    return (
      (s -= e),
      0 === (i -= t) ? (s > 0 ? 0 : 4) : 1 === i ? s + 6 : 2 - s
    );
  }
  static #Ul = new Int32Array([
    0, 1, -1, 1, -1, 0, -1, -1, 0, -1, 1, -1, 1, 0, 1, 1,
  ]);
  static #zl(t, e, i, s, n, r, a) {
    const o = this.#Nl(i, s, n, r);
    for (let l = 0; l < 8; l++) {
      const n = (-l + o - a + 16) % 8;
      if (0 !== t[(i + this.#Ul[2 * n]) * e + (s + this.#Ul[2 * n + 1])])
        return n;
    }
    return -1;
  }
  static #Hl(t, e, i, s, n, r, a) {
    const o = this.#Nl(i, s, n, r);
    for (let l = 0; l < 8; l++) {
      const n = (l + o + a + 16) % 8;
      if (0 !== t[(i + this.#Ul[2 * n]) * e + (s + this.#Ul[2 * n + 1])])
        return n;
    }
    return -1;
  }
  static #jl(t, e, i, s) {
    const n = t.length,
      r = new Int32Array(n);
    for (let h = 0; h < n; h++) r[h] = t[h] <= s ? 1 : 0;
    for (let h = 1; h < i - 1; h++) r[h * e] = r[h * e + e - 1] = 0;
    for (let h = 0; h < e; h++) r[h] = r[e * i - 1 - h] = 0;
    let a,
      o = 1;
    const l = [];
    for (let h = 1; h < i - 1; h++) {
      a = 1;
      for (let t = 1; t < e - 1; t++) {
        const i = h * e + t,
          s = r[i];
        if (0 === s) continue;
        let n = h,
          c = t;
        if (1 === s && 0 === r[i - 1]) ((o += 1), (c -= 1));
        else {
          if (!(s >= 1 && 0 === r[i + 1])) {
            1 !== s && (a = Math.abs(s));
            continue;
          }
          ((o += 1), (c += 1), s > 1 && (a = s));
        }
        const d = [t, h],
          u = c === t + 1,
          p = { isHole: u, points: d, id: o, parent: 0 };
        let g;
        l.push(p);
        for (const t of l)
          if (t.id === a) {
            g = t;
            break;
          }
        g
          ? g.isHole
            ? (p.parent = u ? g.parent : a)
            : (p.parent = u ? a : g.parent)
          : (p.parent = u ? a : 0);
        const m = this.#zl(r, e, h, t, n, c, 0);
        if (-1 === m) {
          ((r[i] = -o), 1 !== r[i] && (a = Math.abs(r[i])));
          continue;
        }
        let f = this.#Ul[2 * m],
          b = this.#Ul[2 * m + 1];
        const v = h + f,
          y = t + b;
        ((n = v), (c = y));
        let w = h,
          A = t;
        for (;;) {
          const s = this.#Hl(r, e, w, A, n, c, 1);
          ((f = this.#Ul[2 * s]), (b = this.#Ul[2 * s + 1]));
          const l = w + f,
            u = A + b;
          d.push(u, l);
          const p = w * e + A;
          if (
            (0 === r[p + 1] ? (r[p] = -o) : 1 === r[p] && (r[p] = o),
            l === h && u === t && w === v && A === y)
          ) {
            1 !== r[i] && (a = Math.abs(r[i]));
            break;
          }
          ((n = w), (c = A), (w = l), (A = u));
        }
      }
    }
    return l;
  }
  static #Gl(t, e, i, s) {
    if (i - e <= 4) {
      for (let n = e; n < i - 2; n += 2) s.push(t[n], t[n + 1]);
      return;
    }
    const n = t[e],
      r = t[e + 1],
      a = t[i - 4] - n,
      o = t[i - 3] - r,
      l = Math.hypot(a, o),
      h = a / l,
      c = o / l,
      d = h * r - c * n,
      u = o / a,
      p = 1 / l,
      g = Math.atan(u),
      m = Math.cos(g),
      f = Math.sin(g),
      b = p * (Math.abs(m) + Math.abs(f)),
      v = p * (1 - b + b ** 2),
      y = Math.max(
        Math.atan(Math.abs(f + m) * v),
        Math.atan(Math.abs(f - m) * v),
      );
    let w = 0,
      A = e;
    for (let x = e + 2; x < i - 2; x += 2) {
      const e = Math.abs(d - h * t[x + 1] + c * t[x]);
      e > w && ((A = x), (w = e));
    }
    w > (l * y) ** 2
      ? (this.#Gl(t, e, A + 2, s), this.#Gl(t, A, i, s))
      : s.push(n, r);
  }
  static #Vl(t) {
    const e = [],
      i = t.length;
    return (
      this.#Gl(t, 0, i, e),
      e.push(t[i - 2], t[i - 1]),
      e.length <= 4 ? null : e
    );
  }
  static #Wl(t, e, i, s, n, r) {
    const a = new Float32Array(r ** 2),
      o = -2 * s ** 2,
      l = r >> 1;
    for (let g = 0; g < r; g++) {
      const t = (g - l) ** 2;
      for (let e = 0; e < r; e++)
        a[g * r + e] = Math.exp((t + (e - l) ** 2) / o);
    }
    const h = new Float32Array(256),
      c = -2 * n ** 2;
    for (let g = 0; g < 256; g++) h[g] = Math.exp(g ** 2 / c);
    const d = t.length,
      u = new Uint8Array(d),
      p = new Uint32Array(256);
    for (let g = 0; g < i; g++)
      for (let s = 0; s < e; s++) {
        const n = g * e + s,
          o = t[n];
        let c = 0,
          d = 0;
        for (let u = 0; u < r; u++) {
          const n = g + u - l;
          if (!(n < 0 || n >= i))
            for (let i = 0; i < r; i++) {
              const p = s + i - l;
              if (p < 0 || p >= e) continue;
              const g = t[n * e + p],
                m = a[u * r + i] * h[Math.abs(g - o)];
              ((c += g * m), (d += m));
            }
        }
        p[(u[n] = Math.round(c / d))]++;
      }
    return [u, p];
  }
  static #$l(t) {
    const e = new Uint32Array(256);
    for (const i of t) e[i]++;
    return e;
  }
  static #Xl(t) {
    const e = t.length,
      i = new Uint8ClampedArray(e >> 2);
    let s = -1 / 0,
      n = 1 / 0;
    for (let a = 0, o = i.length; a < o; a++) {
      const e = (i[a] = t[a << 2]);
      ((s = Math.max(s, e)), (n = Math.min(n, e)));
    }
    const r = 255 / (s - n);
    for (let a = 0, o = i.length; a < o; a++) i[a] = (i[a] - n) * r;
    return i;
  }
  static #ql(t) {
    let e,
      i = -1 / 0,
      s = -1 / 0;
    const n = t.findIndex((t) => 0 !== t);
    let r = n,
      a = n;
    for (e = n; e < 256; e++) {
      const n = t[e];
      n > i && (e - r > s && ((s = e - r), (a = e - 1)), (i = n), (r = e));
    }
    for (e = a - 1; e >= 0 && !(t[e] > t[e + 1]); e--);
    return e;
  }
  static #Kl(t) {
    const e = t,
      { width: i, height: s } = t,
      { maxDim: n } = this.#Ol;
    let r = i,
      a = s;
    if (i > n || s > n) {
      let o = i,
        l = s,
        h = Math.log2(Math.max(i, s) / n);
      const c = Math.floor(h);
      h = h === c ? c - 1 : c;
      for (let i = 0; i < h; i++) {
        ((r = Math.ceil(o / 2)), (a = Math.ceil(l / 2)));
        const i = new OffscreenCanvas(r, a);
        (i.getContext("2d").drawImage(t, 0, 0, o, l, 0, 0, r, a),
          (o = r),
          (l = a),
          t !== e && t.close(),
          (t = i.transferToImageBitmap()));
      }
      const d = Math.min(n / r, n / a);
      ((r = Math.round(r * d)), (a = Math.round(a * d)));
    }
    const o = new OffscreenCanvas(r, a).getContext("2d", {
      willReadFrequently: !0,
    });
    ((o.fillStyle = "white"),
      o.fillRect(0, 0, r, a),
      (o.filter = "grayscale(1)"),
      o.drawImage(t, 0, 0, t.width, t.height, 0, 0, r, a));
    const l = o.getImageData(0, 0, r, a).data;
    return [this.#Xl(l), r, a];
  }
  static extractContoursFromText(
    t,
    { fontFamily: e, fontStyle: i, fontWeight: s },
    n,
    r,
    a,
    o,
  ) {
    let l = new OffscreenCanvas(1, 1),
      h = l.getContext("2d", { alpha: !1 });
    const c = (h.font = `${i} ${s} 200px ${e}`),
      {
        actualBoundingBoxLeft: d,
        actualBoundingBoxRight: u,
        actualBoundingBoxAscent: p,
        actualBoundingBoxDescent: g,
        fontBoundingBoxAscent: m,
        fontBoundingBoxDescent: f,
        width: b,
      } = h.measureText(t),
      v = Math.ceil(1.5 * Math.max(Math.abs(d) + Math.abs(u) || 0, b)),
      y = Math.ceil(
        1.5 *
          Math.max(
            Math.abs(p) + Math.abs(g) || 200,
            Math.abs(m) + Math.abs(f) || 200,
          ),
      );
    ((l = new OffscreenCanvas(v, y)),
      (h = l.getContext("2d", { alpha: !0, willReadFrequently: !0 })),
      (h.font = c),
      (h.filter = "grayscale(1)"),
      (h.fillStyle = "white"),
      h.fillRect(0, 0, v, y),
      (h.fillStyle = "black"),
      h.fillText(t, (0.5 * v) / 2, (1.5 * y) / 2));
    const w = this.#Xl(h.getImageData(0, 0, v, y).data),
      A = this.#$l(w),
      x = this.#ql(A),
      S = this.#jl(w, v, y, x);
    return this.processDrawnLines({
      lines: { curves: S, width: v, height: y },
      pageWidth: n,
      pageHeight: r,
      rotation: a,
      innerMargin: o,
      mustSmooth: !0,
      areContours: !0,
    });
  }
  static process(t, e, i, s, n) {
    const [r, a, o] = this.#Kl(t),
      [l, h] = this.#Wl(
        r,
        a,
        o,
        Math.hypot(a, o) * this.#Ol.sigmaSFactor,
        this.#Ol.sigmaR,
        this.#Ol.kernelSize,
      ),
      c = this.#ql(h),
      d = this.#jl(l, a, o, c);
    return this.processDrawnLines({
      lines: { curves: d, width: a, height: o },
      pageWidth: e,
      pageHeight: i,
      rotation: s,
      innerMargin: n,
      mustSmooth: !0,
      areContours: !0,
    });
  }
  static processDrawnLines({
    lines: t,
    pageWidth: e,
    pageHeight: i,
    rotation: s,
    innerMargin: n,
    mustSmooth: r,
    areContours: a,
  }) {
    s % 180 != 0 && ([e, i] = [i, e]);
    const { curves: o, width: l, height: h } = t,
      c = t.thickness ?? 0,
      d = [],
      u = Math.min(e / l, i / h),
      p = u / e,
      g = u / i,
      m = [];
    for (const { points: b } of o) {
      const t = r ? this.#Vl(b) : b;
      if (!t) continue;
      m.push(t);
      const e = t.length,
        i = new Float32Array(e),
        s = new Float32Array(3 * (2 === e ? 2 : e - 2));
      if ((d.push({ line: s, points: i }), 2 === e)) {
        ((i[0] = t[0] * p),
          (i[1] = t[1] * g),
          s.set([NaN, NaN, NaN, NaN, i[0], i[1]], 0));
        continue;
      }
      let [n, a, o, l] = t;
      ((n *= p),
        (a *= g),
        (o *= p),
        (l *= g),
        i.set([n, a, o, l], 0),
        s.set([NaN, NaN, NaN, NaN, n, a], 0));
      for (let r = 4; r < e; r += 2) {
        const e = (i[r] = t[r] * p),
          h = (i[r + 1] = t[r + 1] * g);
        (s.set(qs.createBezierPoints(n, a, o, l, e, h), 3 * (r - 2)),
          ([n, a, o, l] = [o, l, e, h]));
      }
    }
    if (0 === d.length) return null;
    const f = a ? new hn() : new an();
    return (
      f.build(d, e, i, 1, s, a ? 0 : c, n),
      {
        outline: f,
        newCurves: m,
        areContours: a,
        thickness: c,
        width: l,
        height: h,
      }
    );
  }
  static async compressSignature({
    outlines: t,
    areContours: e,
    thickness: i,
    width: s,
    height: n,
  }) {
    let r,
      a = 1 / 0,
      o = -1 / 0,
      l = 0;
    for (const b of t) {
      l += b.length;
      for (let t = 2, e = b.length; t < e; t++) {
        const e = b[t] - b[t - 2];
        ((a = Math.min(a, e)), (o = Math.max(o, e)));
      }
    }
    r =
      a >= -128 && o <= 127
        ? Int8Array
        : a >= -32768 && o <= 32767
          ? Int16Array
          : Int32Array;
    const h = t.length,
      c = 8 + 3 * h,
      d = new Uint32Array(c);
    let u = 0;
    ((d[u++] =
      c * Uint32Array.BYTES_PER_ELEMENT + (l - 2 * h) * r.BYTES_PER_ELEMENT),
      (d[u++] = 0),
      (d[u++] = s),
      (d[u++] = n),
      (d[u++] = e ? 0 : 1),
      (d[u++] = Math.max(0, Math.floor(i ?? 0))),
      (d[u++] = h),
      (d[u++] = r.BYTES_PER_ELEMENT));
    for (const b of t)
      ((d[u++] = b.length - 2), (d[u++] = b[0]), (d[u++] = b[1]));
    const p = new CompressionStream("deflate-raw"),
      g = p.writable.getWriter();
    (await g.ready, g.write(d));
    const m = r.prototype.constructor;
    for (const b of t) {
      const t = new m(b.length - 2);
      for (let e = 2, i = b.length; e < i; e++) t[e - 2] = b[e] - b[e - 2];
      g.write(t);
    }
    g.close();
    const f = await new Response(p.readable).arrayBuffer();
    return new Uint8Array(f).toBase64();
  }
  static async decompressSignature(t) {
    try {
      const e = Uint8Array.fromBase64(t),
        { readable: i, writable: s } = new DecompressionStream("deflate-raw"),
        n = s.getWriter();
      (await n.ready,
        n
          .write(e)
          .then(async () => {
            (await n.ready, await n.close());
          })
          .catch(() => {}));
      let r = null,
        a = 0;
      for await (const t of i)
        ((r ||= new Uint8Array(new Uint32Array(t.buffer, 0, 4)[0])),
          r.set(t, a),
          (a += t.length));
      const o = new Uint32Array(r.buffer, 0, r.length >> 2),
        l = o[1];
      if (0 !== l) throw new Error(`Invalid version: ${l}`);
      const h = o[2],
        c = o[3],
        d = 0 === o[4],
        u = o[5],
        p = o[6],
        g = o[7],
        m = [],
        f = (8 + 3 * p) * Uint32Array.BYTES_PER_ELEMENT;
      let b;
      switch (g) {
        case Int8Array.BYTES_PER_ELEMENT:
          b = new Int8Array(r.buffer, f);
          break;
        case Int16Array.BYTES_PER_ELEMENT:
          b = new Int16Array(r.buffer, f);
          break;
        case Int32Array.BYTES_PER_ELEMENT:
          b = new Int32Array(r.buffer, f);
      }
      a = 0;
      for (let t = 0; t < p; t++) {
        const e = o[3 * t + 8],
          i = new Float32Array(e + 2);
        m.push(i);
        for (let s = 0; s < 2; s++) i[s] = o[3 * t + 8 + s + 1];
        for (let t = 0; t < e; t++) i[t + 2] = i[t] + b[a++];
      }
      return { areContours: d, thickness: u, outlines: m, width: h, height: c };
    } catch (e) {
      return null;
    }
  }
}
class dn extends sn {
  constructor() {
    (super(),
      super.updateProperties({
        fill: Ut._defaultLineColor,
        "stroke-width": 0,
      }));
  }
  clone() {
    const t = new dn();
    return (t.updateAll(this), t);
  }
}
class un extends on {
  constructor(t) {
    (super(t),
      super.updateProperties({
        stroke: Ut._defaultLineColor,
        "stroke-width": 1,
      }));
  }
  clone() {
    const t = new un(this._viewParameters);
    return (t.updateAll(this), t);
  }
}
class pn extends nn {
  #Yl = !1;
  #Jl = null;
  #Ql = null;
  #Zl = null;
  static _type = "signature";
  static _editorType = l.SIGNATURE;
  static _defaultDrawingOptions = null;
  constructor(t) {
    (super({ ...t, mustBeCommitted: !0, name: "signatureEditor" }),
      (this._willKeepAspectRatio = !0),
      (this.#Ql = t.signatureData || null),
      (this.#Jl = null),
      (this.defaultL10nId = "pdfjs-editor-signature-editor1"));
  }
  static initialize(t, e) {
    (Ut.initialize(t, e),
      (this._defaultDrawingOptions = new dn()),
      (this._defaultDrawnSignatureOptions = new un(e.viewParameters)));
  }
  static getDefaultDrawingOptions(t) {
    const e = this._defaultDrawingOptions.clone();
    return (e.updateProperties(t), e);
  }
  static get supportMultipleDrawings() {
    return !1;
  }
  static get typesMap() {
    return E(this, "typesMap", new Map());
  }
  static get isDrawer() {
    return !1;
  }
  get telemetryFinalData() {
    return { type: "signature", hasDescription: !!this.#Jl };
  }
  static computeTelemetryFinalData(t) {
    const e = t.get("hasDescription");
    return { hasAltText: e.get(!0) ?? 0, hasNoAltText: e.get(!1) ?? 0 };
  }
  get isResizable() {
    return !0;
  }
  onScaleChanging() {
    null !== this._drawId && super.onScaleChanging();
  }
  render() {
    if (this.div) return this.div;
    let t, e;
    const { _isCopy: i } = this;
    if (
      (i && ((this._isCopy = !1), (t = this.x), (e = this.y)),
      super.render(),
      null === this._drawId)
    )
      if (this.#Ql) {
        const {
            lines: t,
            mustSmooth: e,
            areContours: i,
            description: s,
            uuid: n,
            heightInPage: r,
          } = this.#Ql,
          {
            rawDims: { pageWidth: a, pageHeight: o },
            rotation: l,
          } = this.parent.viewport,
          h = cn.processDrawnLines({
            lines: t,
            pageWidth: a,
            pageHeight: o,
            rotation: l,
            innerMargin: pn._INNER_MARGIN,
            mustSmooth: e,
            areContours: i,
          });
        this.addSignature(h, r, s, n);
      } else
        (this.div.setAttribute(
          "data-l10n-args",
          JSON.stringify({ description: "" }),
        ),
          (this.div.hidden = !0),
          this._uiManager.getSignature(this));
    else
      this.div.setAttribute(
        "data-l10n-args",
        JSON.stringify({ description: this.#Jl || "" }),
      );
    return (i && ((this._isCopy = !0), this._moveAfterPaste(t, e)), this.div);
  }
  setUuid(t) {
    ((this.#Zl = t), this.addEditToolbar());
  }
  getUuid() {
    return this.#Zl;
  }
  get description() {
    return this.#Jl;
  }
  set description(t) {
    ((this.#Jl = t),
      this.div &&
        (this.div.setAttribute(
          "data-l10n-args",
          JSON.stringify({ description: t }),
        ),
        super.addEditToolbar().then((e) => {
          e?.updateEditSignatureButton(t);
        })));
  }
  getSignaturePreview() {
    const {
        newCurves: t,
        areContours: e,
        thickness: i,
        width: s,
        height: n,
      } = this.#Ql,
      r = Math.max(s, n);
    return {
      areContours: e,
      outline: cn.processDrawnLines({
        lines: {
          curves: t.map((t) => ({ points: t })),
          thickness: i,
          width: s,
          height: n,
        },
        pageWidth: r,
        pageHeight: r,
        rotation: 0,
        innerMargin: 0,
        mustSmooth: !1,
        areContours: e,
      }).outline,
    };
  }
  get toolbarButtons() {
    return this._uiManager.signatureManager
      ? [["editSignature", this._uiManager.signatureManager]]
      : super.toolbarButtons;
  }
  addSignature(t, e, i, s) {
    const { x: n, y: r } = this,
      { outline: a } = (this.#Ql = t);
    let o;
    ((this.#Yl = a instanceof hn),
      (this.description = i),
      this.#Yl
        ? (o = pn.getDefaultDrawingOptions())
        : ((o = pn._defaultDrawnSignatureOptions.clone()),
          o.updateProperties({ "stroke-width": a.thickness })),
      this._addOutlines({ drawOutlines: a, drawingOptions: o }));
    const [, l] = this.pageDimensions;
    let h = e / l;
    ((h = h >= 1 ? 0.5 : h),
      (this.width *= h / this.height),
      this.width >= 1 && ((h *= 0.9 / this.width), (this.width = 0.9)),
      (this.height = h),
      this.setDims(),
      (this.x = n),
      (this.y = r),
      this.center(),
      this._onResized(),
      this.onScaleChanging(),
      this.rotate(),
      this._uiManager.addToAnnotationStorage(this),
      this.setUuid(s),
      this._reportTelemetry({
        action: "pdfjs.signature.inserted",
        data: { hasBeenSaved: !!s, hasDescription: !!i },
      }),
      (this.div.hidden = !1));
  }
  getFromImage(t) {
    const {
      rawDims: { pageWidth: e, pageHeight: i },
      rotation: s,
    } = this.parent.viewport;
    return cn.process(t, e, i, s, pn._INNER_MARGIN);
  }
  getFromText(t, e) {
    const {
      rawDims: { pageWidth: i, pageHeight: s },
      rotation: n,
    } = this.parent.viewport;
    return cn.extractContoursFromText(t, e, i, s, n, pn._INNER_MARGIN);
  }
  getDrawnSignature(t) {
    const {
      rawDims: { pageWidth: e, pageHeight: i },
      rotation: s,
    } = this.parent.viewport;
    return cn.processDrawnLines({
      lines: t,
      pageWidth: e,
      pageHeight: i,
      rotation: s,
      innerMargin: pn._INNER_MARGIN,
      mustSmooth: !1,
      areContours: !1,
    });
  }
  createDrawingOptions({ areContours: t, thickness: e }) {
    t
      ? (this._drawingOptions = pn.getDefaultDrawingOptions())
      : ((this._drawingOptions = pn._defaultDrawnSignatureOptions.clone()),
        this._drawingOptions.updateProperties({ "stroke-width": e }));
  }
  serialize(t = !1) {
    if (this.isEmpty()) return null;
    const { lines: e, points: i } = this.serializeDraw(t),
      {
        _drawingOptions: { "stroke-width": s },
      } = this,
      n = Object.assign(super.serialize(t), {
        isSignature: !0,
        areContours: this.#Yl,
        color: [0, 0, 0],
        thickness: this.#Yl ? 0 : s,
      });
    return (
      this.addComment(n),
      t
        ? ((n.paths = { lines: e, points: i }),
          (n.uuid = this.#Zl),
          (n.isCopy = !0))
        : (n.lines = e),
      this.#Jl && (n.accessibilityData = { type: "Figure", alt: this.#Jl }),
      n
    );
  }
  static deserializeDraw(t, e, i, s, n, r) {
    return r.areContours
      ? hn.deserialize(t, e, i, s, n, r)
      : an.deserialize(t, e, i, s, n, r);
  }
  static async deserialize(t, e, i) {
    const s = await super.deserialize(t, e, i);
    return (
      (s.#Yl = t.areContours),
      (s.description = t.accessibilityData?.alt || ""),
      (s.#Zl = t.uuid),
      s
    );
  }
}
class gn extends Ut {
  #th = null;
  #eh = null;
  #ih = null;
  #sh = null;
  #nh = null;
  #rh = "";
  #ah = null;
  #oh = !1;
  #lh = null;
  #hh = !1;
  #ch = !1;
  static _type = "stamp";
  static _editorType = l.STAMP;
  constructor(t) {
    (super({ ...t, name: "stampEditor" }),
      (this.#sh = t.bitmapUrl),
      (this.#nh = t.bitmapFile),
      (this.defaultL10nId = "pdfjs-editor-stamp-editor"));
  }
  static initialize(t, e) {
    Ut.initialize(t, e);
  }
  static isHandlingMimeForPasting(t) {
    return pt.includes(t);
  }
  static paste(t, e) {
    e.pasteEditor({ mode: l.STAMP }, { bitmapFile: t.getAsFile() });
  }
  altTextFinish() {
    (this._uiManager.useNewAltTextFlow && (this.div.hidden = !1),
      super.altTextFinish());
  }
  get telemetryFinalData() {
    return { type: "stamp", hasAltText: !!this.altTextData?.altText };
  }
  static computeTelemetryFinalData(t) {
    const e = t.get("hasAltText");
    return { hasAltText: e.get(!0) ?? 0, hasNoAltText: e.get(!1) ?? 0 };
  }
  #dh(t, e = !1) {
    t
      ? ((this.#th = t.bitmap),
        e || ((this.#eh = t.id), (this.#hh = t.isSvg)),
        t.file && (this.#rh = t.file.name),
        this.#uh())
      : this.remove();
  }
  #ph() {
    if (((this.#ih = null), this._uiManager.enableWaiting(!1), this.#ah))
      if (
        this._uiManager.useNewAltTextWhenAddingImage &&
        this._uiManager.useNewAltTextFlow &&
        this.#th
      )
        this.addEditToolbar().then(() => {
          (this._editToolbar.hide(), this._uiManager.editAltText(this, !0));
        });
      else {
        if (
          !this._uiManager.useNewAltTextWhenAddingImage &&
          this._uiManager.useNewAltTextFlow &&
          this.#th
        ) {
          this._reportTelemetry({
            action: "pdfjs.image.image_added",
            data: { alt_text_modal: !1, alt_text_type: "empty" },
          });
          try {
            this.mlGuessAltText();
          } catch {}
        }
        this.div.focus();
      }
  }
  async mlGuessAltText(t = null, e = !0) {
    if (this.hasAltTextData()) return null;
    const { mlManager: i } = this._uiManager;
    if (!i) throw new Error("No ML.");
    if (!(await i.isEnabledFor("altText")))
      throw new Error("ML isn't enabled for alt text.");
    const {
        data: s,
        width: n,
        height: r,
      } = t || this.copyCanvas(null, null, !0).imageData,
      a = await i.guess({
        name: "altText",
        request: { data: s, width: n, height: r, channels: s.length / (n * r) },
      });
    if (!a) throw new Error("No response from the AI service.");
    if (a.error) throw new Error("Error from the AI service.");
    if (a.cancel) return null;
    if (!a.output) throw new Error("No valid response from the AI service.");
    const o = a.output;
    return (
      await this.setGuessedAltText(o),
      e &&
        !this.hasAltTextData() &&
        (this.altTextData = { alt: o, decorative: !1 }),
      o
    );
  }
  #gh() {
    if (this.#eh)
      return (
        this._uiManager.enableWaiting(!0),
        void this._uiManager.imageManager
          .getFromId(this.#eh)
          .then((t) => this.#dh(t, !0))
          .finally(() => this.#ph())
      );
    if (this.#sh) {
      const t = this.#sh;
      return (
        (this.#sh = null),
        this._uiManager.enableWaiting(!0),
        void (this.#ih = this._uiManager.imageManager
          .getFromUrl(t)
          .then((t) => this.#dh(t))
          .finally(() => this.#ph()))
      );
    }
    if (this.#nh) {
      const t = this.#nh;
      return (
        (this.#nh = null),
        this._uiManager.enableWaiting(!0),
        void (this.#ih = this._uiManager.imageManager
          .getFromFile(t)
          .then((t) => this.#dh(t))
          .finally(() => this.#ph()))
      );
    }
    const t = document.createElement("input");
    ((t.type = "file"), (t.accept = pt.join(",")));
    const e = this._uiManager._signal;
    ((this.#ih = new Promise((i) => {
      (t.addEventListener(
        "change",
        async () => {
          if (t.files && 0 !== t.files.length) {
            this._uiManager.enableWaiting(!0);
            const e = await this._uiManager.imageManager.getFromFile(
              t.files[0],
            );
            (this._reportTelemetry({
              action: "pdfjs.image.image_selected",
              data: { alt_text_modal: this._uiManager.useNewAltTextFlow },
            }),
              this.#dh(e));
          } else this.remove();
          i();
        },
        { signal: e },
      ),
        t.addEventListener(
          "cancel",
          () => {
            (this.remove(), i());
          },
          { signal: e },
        ));
    }).finally(() => this.#ph())),
      t.click());
  }
  remove() {
    (this.#eh &&
      ((this.#th = null),
      this._uiManager.imageManager.deleteId(this.#eh),
      this.#ah?.remove(),
      (this.#ah = null),
      this.#lh && (clearTimeout(this.#lh), (this.#lh = null))),
      super.remove());
  }
  rebuild() {
    this.parent
      ? (super.rebuild(),
        null !== this.div &&
          (this.#eh && null === this.#ah && this.#gh(),
          this.isAttachedToDOM || this.parent.add(this)))
      : this.#eh && this.#gh();
  }
  onceAdded(t) {
    ((this._isDraggable = !0), t && this.div.focus());
  }
  isEmpty() {
    return !(
      this.#ih ||
      this.#th ||
      this.#sh ||
      this.#nh ||
      this.#eh ||
      this.#oh
    );
  }
  get toolbarButtons() {
    return [["altText", this.createAltText()]];
  }
  get isResizable() {
    return !0;
  }
  render() {
    if (this.div) return this.div;
    let t, e;
    return (
      this._isCopy && ((t = this.x), (e = this.y)),
      super.render(),
      (this.div.hidden = !0),
      this.createAltText(),
      this.#oh || (this.#th ? this.#uh() : this.#gh()),
      this._isCopy && this._moveAfterPaste(t, e),
      this._uiManager.addShouldRescale(this),
      this.div
    );
  }
  setCanvas(t, e) {
    const { id: i, bitmap: s } = this._uiManager.imageManager.getFromCanvas(
      t,
      e,
    );
    (e.remove(),
      i &&
        this._uiManager.imageManager.isValidId(i) &&
        ((this.#eh = i), s && (this.#th = s), (this.#oh = !1), this.#uh()));
  }
  _onResized() {
    this.onScaleChanging();
  }
  onScaleChanging() {
    this.parent &&
      (null !== this.#lh && clearTimeout(this.#lh),
      (this.#lh = setTimeout(() => {
        ((this.#lh = null), this.#mh());
      }, 200)));
  }
  #uh() {
    const { div: t } = this;
    let { width: e, height: i } = this.#th;
    const [s, n] = this.pageDimensions,
      r = 0.75;
    if (this.width) ((e = this.width * s), (i = this.height * n));
    else if (e > r * s || i > r * n) {
      const t = Math.min((r * s) / e, (r * n) / i);
      ((e *= t), (i *= t));
    }
    this._uiManager.enableWaiting(!1);
    const a = (this.#ah = document.createElement("canvas"));
    (a.setAttribute("role", "img"),
      this.addContainer(a),
      (this.width = e / s),
      (this.height = i / n),
      this.setDims(),
      this._initialOptions?.isCentered
        ? this.center()
        : this.fixAndSetPosition(),
      (this._initialOptions = null),
      (this._uiManager.useNewAltTextWhenAddingImage &&
        this._uiManager.useNewAltTextFlow &&
        !this.annotationElementId) ||
        (t.hidden = !1),
      this.#mh(),
      this.#ch || (this.parent.addUndoableEditor(this), (this.#ch = !0)),
      this._reportTelemetry({ action: "inserted_image" }),
      this.#rh && this.div.setAttribute("aria-description", this.#rh),
      this.annotationElementId ||
        this._uiManager.a11yAlert("pdfjs-editor-stamp-added-alert"));
  }
  copyCanvas(t, e, i = !1) {
    t || (t = 224);
    const { width: s, height: n } = this.#th,
      r = new ut();
    let a = this.#th,
      o = s,
      l = n,
      h = null;
    if (e) {
      if (s > e || n > e) {
        const t = Math.min(e / s, e / n);
        ((o = Math.floor(s * t)), (l = Math.floor(n * t)));
      }
      h = document.createElement("canvas");
      const t = (h.width = Math.ceil(o * r.sx)),
        i = (h.height = Math.ceil(l * r.sy));
      this.#hh || (a = this.#fh(t, i));
      const c = h.getContext("2d");
      c.filter = this._uiManager.hcmFilter;
      let d = "white",
        u = "#cfcfd8";
      "none" !== this._uiManager.hcmFilter
        ? (u = "black")
        : gt.isDarkMode && ((d = "#8f8f9d"), (u = "#42414d"));
      const p = 15,
        g = p * r.sx,
        m = p * r.sy,
        f = new OffscreenCanvas(2 * g, 2 * m),
        b = f.getContext("2d");
      ((b.fillStyle = d),
        b.fillRect(0, 0, 2 * g, 2 * m),
        (b.fillStyle = u),
        b.fillRect(0, 0, g, m),
        b.fillRect(g, m, g, m),
        (c.fillStyle = c.createPattern(f, "repeat")),
        c.fillRect(0, 0, t, i),
        c.drawImage(a, 0, 0, a.width, a.height, 0, 0, t, i));
    }
    let c = null;
    if (i) {
      let e, i;
      if (r.symmetric && a.width < t && a.height < t)
        ((e = a.width), (i = a.height));
      else if (((a = this.#th), s > t || n > t)) {
        const r = Math.min(t / s, t / n);
        ((e = Math.floor(s * r)),
          (i = Math.floor(n * r)),
          this.#hh || (a = this.#fh(e, i)));
      }
      const o = new OffscreenCanvas(e, i).getContext("2d", {
        willReadFrequently: !0,
      });
      (o.drawImage(a, 0, 0, a.width, a.height, 0, 0, e, i),
        (c = { width: e, height: i, data: o.getImageData(0, 0, e, i).data }));
    }
    return { canvas: h, width: o, height: l, imageData: c };
  }
  #fh(t, e) {
    const { width: i, height: s } = this.#th;
    let n = i,
      r = s,
      a = this.#th;
    for (; n > 2 * t || r > 2 * e; ) {
      const i = n,
        s = r;
      (n > 2 * t && (n = n >= 16384 ? Math.floor(n / 2) - 1 : Math.ceil(n / 2)),
        r > 2 * e &&
          (r = r >= 16384 ? Math.floor(r / 2) - 1 : Math.ceil(r / 2)));
      const o = new OffscreenCanvas(n, r);
      (o.getContext("2d").drawImage(a, 0, 0, i, s, 0, 0, n, r),
        (a = o.transferToImageBitmap()));
    }
    return a;
  }
  #mh() {
    const [t, e] = this.parentDimensions,
      { width: i, height: s } = this,
      n = new ut(),
      r = Math.ceil(i * t * n.sx),
      a = Math.ceil(s * e * n.sy),
      o = this.#ah;
    if (!o || (o.width === r && o.height === a)) return;
    ((o.width = r), (o.height = a));
    const l = this.#hh ? this.#th : this.#fh(r, a),
      h = o.getContext("2d");
    ((h.filter = this._uiManager.hcmFilter),
      h.drawImage(l, 0, 0, l.width, l.height, 0, 0, r, a));
  }
  #bh(t) {
    if (t) {
      if (this.#hh) {
        const t = this._uiManager.imageManager.getSvgUrl(this.#eh);
        if (t) return t;
      }
      const t = document.createElement("canvas");
      return (
        ({ width: t.width, height: t.height } = this.#th),
        t.getContext("2d").drawImage(this.#th, 0, 0),
        t.toDataURL()
      );
    }
    if (this.#hh) {
      const [t, e] = this.pageDimensions,
        i = Math.round(this.width * t * q.PDF_TO_CSS_UNITS),
        s = Math.round(this.height * e * q.PDF_TO_CSS_UNITS),
        n = new OffscreenCanvas(i, s);
      return (
        n
          .getContext("2d")
          .drawImage(
            this.#th,
            0,
            0,
            this.#th.width,
            this.#th.height,
            0,
            0,
            i,
            s,
          ),
        n.transferToImageBitmap()
      );
    }
    return structuredClone(this.#th);
  }
  static async deserialize(t, e, i) {
    let s = null,
      n = !1;
    if (t instanceof Gs) {
      const {
        data: {
          rect: r,
          rotation: a,
          id: o,
          structParent: h,
          popupRef: c,
          richText: d,
          contentsObj: u,
          creationDate: p,
          modificationDate: g,
        },
        container: m,
        parent: {
          page: { pageNumber: f },
        },
        canvas: b,
      } = t;
      let v, y;
      b
        ? (delete t.canvas,
          ({ id: v, bitmap: y } = i.imageManager.getFromCanvas(m.id, b)),
          b.remove())
        : ((n = !0), (t._hasNoCanvas = !0));
      const w =
        (await e._structTree.getAriaAttributes(`${z}${o}`))?.get(
          "aria-label",
        ) || "";
      s = t = {
        annotationType: l.STAMP,
        bitmapId: v,
        bitmap: y,
        pageIndex: f - 1,
        rect: r.slice(0),
        rotation: a,
        annotationElementId: o,
        id: o,
        deleted: !1,
        accessibilityData: { decorative: !1, altText: w },
        isSvg: !1,
        structParent: h,
        popupRef: c,
        richText: d,
        comment: u?.str || null,
        creationDate: p,
        modificationDate: g,
      };
    }
    const r = await super.deserialize(t, e, i),
      {
        rect: a,
        bitmap: o,
        bitmapUrl: h,
        bitmapId: c,
        isSvg: d,
        accessibilityData: u,
      } = t;
    (n
      ? (i.addMissingCanvas(t.id, r), (r.#oh = !0))
      : c && i.imageManager.isValidId(c)
        ? ((r.#eh = c), o && (r.#th = o))
        : (r.#sh = h),
      (r.#hh = d));
    const [p, g] = r.pageDimensions;
    return (
      (r.width = (a[2] - a[0]) / p),
      (r.height = (a[3] - a[1]) / g),
      u && (r.altTextData = u),
      (r._initialData = s),
      t.comment && r.setCommentData(t),
      (r.#ch = !!s),
      r
    );
  }
  serialize(t = !1, e = null) {
    if (this.isEmpty()) return null;
    if (this.deleted) return this.serializeDeleted();
    const i = Object.assign(super.serialize(t), {
      bitmapId: this.#eh,
      isSvg: this.#hh,
    });
    if ((this.addComment(i), t))
      return (
        (i.bitmapUrl = this.#bh(!0)),
        (i.accessibilityData = this.serializeAltText(!0)),
        (i.isCopy = !0),
        i
      );
    const { decorative: s, altText: n } = this.serializeAltText(!1);
    if (
      (!s && n && (i.accessibilityData = { type: "Figure", alt: n }),
      this.annotationElementId)
    ) {
      const t = this.#ro(i);
      return t.isSame
        ? null
        : (t.isSameAltText
            ? delete i.accessibilityData
            : (i.accessibilityData.structParent =
                this._initialData.structParent ?? -1),
          (i.id = this.annotationElementId),
          delete i.bitmapId,
          i);
    }
    if (null === e) return i;
    e.stamps ||= new Map();
    const r = this.#hh
      ? (i.rect[2] - i.rect[0]) * (i.rect[3] - i.rect[1])
      : null;
    if (e.stamps.has(this.#eh)) {
      if (this.#hh) {
        const t = e.stamps.get(this.#eh);
        r > t.area &&
          ((t.area = r),
          t.serialized.bitmap.close(),
          (t.serialized.bitmap = this.#bh(!1)));
      }
    } else
      (e.stamps.set(this.#eh, { area: r, serialized: i }),
        (i.bitmap = this.#bh(!1)));
    return i;
  }
  #ro(t) {
    const {
        pageIndex: e,
        accessibilityData: { altText: i },
      } = this._initialData,
      s = t.pageIndex === e,
      n = (t.accessibilityData?.alt || "") === i;
    return {
      isSame:
        !this.hasEditedComment &&
        !this._hasBeenMoved &&
        !this._hasBeenResized &&
        s &&
        n,
      isSameAltText: n,
    };
  }
  renderAnnotationElement(t) {
    return this.deleted
      ? (t.hide(), null)
      : (t.updateEdited({ rect: this.getPDFRect(), popup: this.comment }),
        null);
  }
}
class mn {
  #Ha;
  #vh = !1;
  #yh = null;
  #wh = null;
  #Ah = null;
  #xh = new Map();
  #Sh = !1;
  #Eh = !1;
  #Ch = !1;
  #_h = null;
  #Th = null;
  #Mh = null;
  #Dh = null;
  #Ph = null;
  #kh = -1;
  #D;
  static _initialized = !1;
  static #ot = new Map([Xs, ln, gn, en, pn].map((t) => [t._editorType, t]));
  constructor({
    uiManager: t,
    pageIndex: e,
    div: i,
    structTreeLayer: s,
    accessibilityManager: n,
    annotationLayer: r,
    drawLayer: a,
    textLayer: o,
    viewport: l,
    l10n: h,
  }) {
    const c = [...mn.#ot.values()];
    if (!mn._initialized) {
      mn._initialized = !0;
      for (const e of c) e.initialize(h, t);
    }
    (t.registerEditorTypes(c),
      (this.#D = t),
      (this.pageIndex = e),
      (this.div = i),
      (this.#Ha = n),
      (this.#yh = r),
      (this.viewport = l),
      (this.#Mh = o),
      (this.drawLayer = a),
      (this._structTree = s),
      this.#D.addLayer(this));
  }
  updatePageIndex(t) {
    for (const e of this.#Ih) e.updatePageIndex(t);
    ((this.pageIndex = t), this.#D.addLayer(this));
  }
  async setClonedFrom(t) {
    if (!t) return;
    const e = [];
    for (const i of t.#Ih) {
      const t = i.serialize(!0);
      t &&
        ((t.isCopy = !1),
        e.push(
          this.deserialize(t).then((t) => {
            t && this.addOrRebuild(t);
          }),
        ));
    }
    await Promise.all(e);
  }
  get isEmpty() {
    return 0 === this.#xh.size;
  }
  get isInvisible() {
    return this.isEmpty && this.#D.getMode() === l.NONE;
  }
  updateToolbar(t) {
    this.#D.updateToolbar(t);
  }
  updateMode(t = this.#D.getMode()) {
    switch ((this.#Rh(), t)) {
      case l.NONE:
        return (
          this.div.classList.toggle("nonEditing", !0),
          this.disableTextSelection(),
          this.togglePointerEvents(!1),
          this.toggleAnnotationLayerPointerEvents(!0),
          void this.disableClick()
        );
      case l.INK:
        (this.disableTextSelection(),
          this.togglePointerEvents(!0),
          this.enableClick());
        break;
      case l.HIGHLIGHT:
        (this.enableTextSelection(),
          this.togglePointerEvents(!1),
          this.disableClick());
        break;
      default:
        (this.disableTextSelection(),
          this.togglePointerEvents(!0),
          this.enableClick());
    }
    this.toggleAnnotationLayerPointerEvents(!1);
    const { classList: e } = this.div;
    if ((e.toggle("nonEditing", !1), t === l.POPUP))
      e.toggle("commentEditing", !0);
    else {
      e.toggle("commentEditing", !1);
      for (const i of mn.#ot.values())
        e.toggle(`${i._type}Editing`, t === i._editorType);
    }
    this.div.hidden = !1;
  }
  hasTextLayer(t) {
    return t === this.#Mh?.div;
  }
  setEditingState(t) {
    this.#D.setEditingState(t);
  }
  addCommands(t) {
    this.#D.addCommands(t);
  }
  cleanUndoStack(t) {
    this.#D.cleanUndoStack(t);
  }
  toggleDrawing(t = !1) {
    this.div.classList.toggle("drawing", !t);
  }
  togglePointerEvents(t = !1) {
    this.div.classList.toggle("disabled", !t);
  }
  toggleAnnotationLayerPointerEvents(t = !1) {
    this.#yh?.togglePointerEvents(t);
  }
  get #Ih() {
    return 0 !== this.#xh.size
      ? this.#xh.values()
      : this.#D.getEditors(this.pageIndex);
  }
  async enable() {
    ((this.#Ch = !0),
      (this.div.tabIndex = 0),
      this.togglePointerEvents(!0),
      this.div.classList.toggle("nonEditing", !1),
      this.#Ph?.abort(),
      (this.#Ph = null));
    const t = new Set();
    for (const i of this.#Ih)
      (i.enableEditing(),
        i.show(!0),
        i.annotationElementId &&
          (this.#D.removeChangedExistingAnnotation(i),
          t.add(i.annotationElementId)));
    const e = this.#yh;
    if (e)
      for (const i of e.getEditableAnnotations()) {
        if ((i.hide(), this.#D.isDeletedAnnotationElement(i.data.id))) continue;
        if (t.has(i.data.id)) continue;
        const e = await this.deserialize(i);
        e && (this.addOrRebuild(e), e.enableEditing());
      }
    ((this.#Ch = !1),
      this.#D._eventBus.dispatch("editorsrendered", {
        source: this,
        pageNumber: this.pageIndex + 1,
      }));
  }
  disable() {
    if (
      ((this.#Eh = !0),
      (this.div.tabIndex = -1),
      this.togglePointerEvents(!1),
      this.div.classList.toggle("nonEditing", !0),
      this.#Mh && !this.#Ph)
    ) {
      this.#Ph = new AbortController();
      const t = this.#D.combinedSignal(this.#Ph);
      this.#Mh.div.addEventListener(
        "pointerdown",
        (t) => {
          const { clientX: e, clientY: i, timeStamp: s } = t;
          if (s - this.#kh > 500) return void (this.#kh = s);
          this.#kh = -1;
          const { classList: n } = this.div;
          n.toggle("getElements", !0);
          const r = document.elementsFromPoint(e, i);
          if ((n.toggle("getElements", !1), !this.div.contains(r[0]))) return;
          let a;
          const l = new RegExp(`^${o}[0-9]+$`);
          for (const o of r)
            if (l.test(o.id)) {
              a = o.id;
              break;
            }
          if (!a) return;
          const h = this.#xh.get(a);
          null === h?.annotationElementId &&
            (t.stopPropagation(), t.preventDefault(), h.dblclick(t));
        },
        { signal: t, capture: !0 },
      );
    }
    const t = this.#yh,
      e = [];
    if (t) {
      const i = new Map(),
        s = new Map();
      for (const t of this.#Ih)
        (t.disableEditing(),
          t.annotationElementId
            ? null === t.serialize()
              ? (s.set(t.annotationElementId, t),
                this.getEditableAnnotation(t.annotationElementId)?.show(),
                t.remove())
              : i.set(t.annotationElementId, t)
            : e.push(t));
      const n = t.getEditableAnnotations();
      for (const t of n) {
        const { id: e } = t.data;
        if (this.#D.isDeletedAnnotationElement(e)) {
          t.updateEdited({ deleted: !0 });
          continue;
        }
        let n = s.get(e);
        n
          ? (n.resetAnnotationElement(t), n.show(!1), t.show())
          : ((n = i.get(e)),
            n &&
              (this.#D.addChangedExistingAnnotation(n),
              n.renderAnnotationElement(t) && n.show(!1)),
            t.show());
      }
    }
    (this.#Rh(), this.isEmpty && (this.div.hidden = !0));
    const { classList: i } = this.div;
    for (const s of mn.#ot.values()) i.remove(`${s._type}Editing`);
    (this.disableTextSelection(),
      this.toggleAnnotationLayerPointerEvents(!0),
      t?.updateFakeAnnotations(e),
      (this.#Eh = !1));
  }
  getEditableAnnotation(t) {
    return this.#yh?.getEditableAnnotation(t) || null;
  }
  setActiveEditor(t) {
    this.#D.getActive() !== t && this.#D.setActiveEditor(t);
  }
  enableTextSelection() {
    if (((this.div.tabIndex = -1), this.#Mh?.div && !this.#Dh)) {
      this.#Dh = new AbortController();
      const t = this.#D.combinedSignal(this.#Dh);
      (this.#Mh.div.addEventListener("pointerdown", this.#Bh.bind(this), {
        signal: t,
      }),
        this.#Mh.div.classList.add("highlighting"));
    }
  }
  disableTextSelection() {
    ((this.div.tabIndex = 0),
      this.#Mh?.div &&
        this.#Dh &&
        (this.#Dh.abort(),
        (this.#Dh = null),
        this.#Mh.div.classList.remove("highlighting")));
  }
  #Bh(t) {
    this.#D.unselectAll();
    const { target: e } = t;
    if (
      e === this.#Mh.div ||
      (("img" === e.getAttribute("role") ||
        e.classList.contains("endOfContent")) &&
        this.#Mh.div.contains(e))
    ) {
      const { isMac: e } = R.platform;
      if (0 !== t.button || (t.ctrlKey && e)) return;
      (this.#D.showAllEditors("highlight", !0, !0),
        this.#Mh.div.classList.add("free"),
        this.toggleDrawing(),
        en.startHighlighting(this, "ltr" === this.#D.direction, {
          target: this.#Mh.div,
          x: t.x,
          y: t.y,
        }),
        this.#Mh.div.addEventListener(
          "pointerup",
          () => {
            (this.#Mh.div.classList.remove("free"), this.toggleDrawing(!0));
          },
          { once: !0, signal: this.#D._signal },
        ),
        t.preventDefault());
    }
  }
  enableClick() {
    if (this.#wh) return;
    this.#wh = new AbortController();
    const t = this.#D.combinedSignal(this.#wh);
    this.div.addEventListener("pointerdown", this.pointerdown.bind(this), {
      signal: t,
    });
    const e = this.pointerup.bind(this);
    (this.div.addEventListener("pointerup", e, { signal: t }),
      this.div.addEventListener("pointercancel", e, { signal: t }));
  }
  disableClick() {
    (this.#wh?.abort(), (this.#wh = null));
  }
  attach(t) {
    this.#xh.set(t.id, t);
    const { annotationElementId: e } = t;
    e &&
      this.#D.isDeletedAnnotationElement(e) &&
      this.#D.removeDeletedAnnotationElement(t);
  }
  detach(t) {
    (this.#xh.delete(t.id),
      this.#Ha?.removePointerInTextLayer(t.contentDiv),
      !this.#Eh &&
        t.annotationElementId &&
        this.#D.addDeletedAnnotationElement(t));
  }
  remove(t) {
    (this.detach(t),
      this.#D.removeEditor(t),
      t.div.remove(),
      (t.isAttachedToDOM = !1));
  }
  changeParent(t) {
    t.parent !== this &&
      (t.parent &&
        t.annotationElementId &&
        (this.#D.addDeletedAnnotationElement(t),
        Ut.deleteAnnotationElement(t),
        (t.annotationElementId = null)),
      this.attach(t),
      t.parent?.detach(t),
      t.setParent(this),
      t.div && t.isAttachedToDOM && (t.div.remove(), this.div.append(t.div)));
  }
  add(t) {
    if (t.parent !== this || !t.isAttachedToDOM) {
      if (
        (this.changeParent(t),
        this.#D.addEditor(t),
        this.attach(t),
        !t.isAttachedToDOM)
      ) {
        const e = t.render();
        (this.div.append(e), (t.isAttachedToDOM = !0));
      }
      (t.fixAndSetPosition(),
        t.onceAdded(!this.#Ch),
        this.#D.addToAnnotationStorage(t),
        t._reportTelemetry(t.telemetryInitialData));
    }
  }
  moveEditorInDOM(t) {
    if (!t.isAttachedToDOM) return;
    const { activeElement: e } = document;
    (t.div.contains(e) &&
      !this.#Ah &&
      ((t._focusEventsAllowed = !1),
      (this.#Ah = setTimeout(() => {
        ((this.#Ah = null),
          t.div.contains(document.activeElement)
            ? (t._focusEventsAllowed = !0)
            : (t.div.addEventListener(
                "focusin",
                () => {
                  t._focusEventsAllowed = !0;
                },
                { once: !0, signal: this.#D._signal },
              ),
              e.focus()));
      }, 0))),
      (t._structTreeParentId = this.#Ha?.moveElementInDOM(
        this.div,
        t.div,
        t.contentDiv,
        !0,
      )));
  }
  addOrRebuild(t) {
    t.needsToBeRebuilt()
      ? ((t.parent ||= this), t.rebuild(), t.show())
      : this.add(t);
  }
  addUndoableEditor(t) {
    this.addCommands({
      cmd: () => t._uiManager.rebuild(t),
      undo: () => {
        t.remove();
      },
      mustExec: !1,
    });
  }
  getEditorByUID(t) {
    for (const e of this.#xh.values()) if (e.uid === t) return e;
    return null;
  }
  getNextId() {
    return this.#D.getId();
  }
  get #Fh() {
    return mn.#ot.get(this.#D.getMode());
  }
  combinedSignal(t) {
    return this.#D.combinedSignal(t);
  }
  #Lh(t) {
    const e = this.#Fh;
    return e ? new e.prototype.constructor(t) : null;
  }
  canCreateNewEmptyEditor() {
    return this.#Fh?.canCreateNewEmptyEditor();
  }
  async pasteEditor(t, e) {
    (this.updateToolbar(t), await this.#D.updateMode(t.mode));
    const { offsetX: i, offsetY: s } = this.#Oh(),
      n = this.getNextId(),
      r = this.#Lh({
        parent: this,
        id: n,
        x: i,
        y: s,
        uiManager: this.#D,
        isCentered: !0,
        ...e,
      });
    r && this.add(r);
  }
  async deserialize(t) {
    return (
      (await mn.#ot
        .get(t.annotationType ?? t.annotationEditorType)
        ?.deserialize(t, this, this.#D)) || null
    );
  }
  createAndAddNewEditor(t, e, i = {}) {
    const s = this.getNextId(),
      n = this.#Lh({
        parent: this,
        id: s,
        x: t.offsetX,
        y: t.offsetY,
        uiManager: this.#D,
        isCentered: e,
        ...i,
      });
    return (n && this.add(n), n);
  }
  get boundingClientRect() {
    return this.div.getBoundingClientRect();
  }
  #Oh() {
    const { x: t, y: e, width: i, height: s } = this.boundingClientRect,
      n = Math.max(0, t),
      r = Math.max(0, e),
      a = (n + Math.min(window.innerWidth, t + i)) / 2 - t,
      o = (r + Math.min(window.innerHeight, e + s)) / 2 - e,
      [l, h] = this.viewport.rotation % 180 == 0 ? [a, o] : [o, a];
    return { offsetX: l, offsetY: h };
  }
  addNewEditor(t = {}) {
    this.createAndAddNewEditor(this.#Oh(), !0, t);
  }
  setSelected(t) {
    this.#D.setSelected(t);
  }
  toggleSelected(t) {
    this.#D.toggleSelected(t);
  }
  unselect(t) {
    this.#D.unselect(t);
  }
  pointerup(t) {
    const { isMac: e } = R.platform;
    if (0 !== t.button || (t.ctrlKey && e)) return;
    if (t.target !== this.div) return;
    if (!this.#Sh) return;
    if (
      ((this.#Sh = !1), this.#Fh?.isDrawer && this.#Fh.supportMultipleDrawings)
    )
      return;
    if (!this.#vh) return void (this.#vh = !0);
    const i = this.#D.getMode();
    i !== l.STAMP && i !== l.SIGNATURE
      ? this.createAndAddNewEditor(t, !1)
      : this.#D.unselectAll();
  }
  pointerdown(t) {
    if (
      (this.#D.getMode() === l.HIGHLIGHT && this.enableTextSelection(),
      this.#Sh)
    )
      return void (this.#Sh = !1);
    const { isMac: e } = R.platform;
    if (0 !== t.button || (t.ctrlKey && e)) return;
    if (t.target !== this.div) return;
    if (((this.#Sh = !0), this.#Fh?.isDrawer))
      return void this.startDrawingSession(t);
    const i = this.#D.getActive();
    this.#vh = !i || i.isEmpty();
  }
  startDrawingSession(t) {
    if ((this.div.focus({ preventScroll: !0 }), this.#_h))
      return void this.#Fh.startDrawing(this, this.#D, !1, t);
    (this.#D.setCurrentDrawingSession(this),
      (this.#_h = new AbortController()));
    const e = this.#D.combinedSignal(this.#_h);
    (this.div.addEventListener(
      "blur",
      ({ relatedTarget: t }) => {
        t &&
          !this.div.contains(t) &&
          ((this.#Th = null), this.commitOrRemove());
      },
      { signal: e },
    ),
      this.#Fh.startDrawing(this, this.#D, !1, t));
  }
  pause(t) {
    if (t) {
      const { activeElement: t } = document;
      return void (this.div.contains(t) && (this.#Th = t));
    }
    this.#Th &&
      setTimeout(() => {
        (this.#Th?.focus(), (this.#Th = null));
      }, 0);
  }
  endDrawingSession(t = !1) {
    return this.#_h
      ? (this.#D.setCurrentDrawingSession(null),
        this.#_h.abort(),
        (this.#_h = null),
        (this.#Th = null),
        this.#Fh.endDrawing(t))
      : null;
  }
  findNewParent(t, e, i) {
    const s = this.#D.findParent(e, i);
    return null !== s && s !== this && (s.changeParent(t), !0);
  }
  commitOrRemove() {
    return !!this.#_h && (this.endDrawingSession(), !0);
  }
  onScaleChanging() {
    this.#_h && this.#Fh.onScaleChangingWhenDrawing(this);
  }
  destroy() {
    (this.commitOrRemove(),
      this.#D.getActive()?.parent === this &&
        (this.#D.commitOrRemove(), this.#D.setActiveEditor(null)),
      this.#Ah && (clearTimeout(this.#Ah), (this.#Ah = null)));
    for (const t of this.#xh.values())
      (this.#Ha?.removePointerInTextLayer(t.contentDiv),
        t.setParent(null),
        (t.isAttachedToDOM = !1),
        t.div.remove());
    ((this.div = null), this.#xh.clear(), this.#D.removeLayer(this));
  }
  #Rh() {
    for (const t of this.#xh.values()) t.isEmpty() && t.remove();
  }
  render({ viewport: t }) {
    ((this.viewport = t), dt(this.div, t));
    for (const e of this.#D.getEditors(this.pageIndex))
      (this.add(e), e.rebuild());
    this.updateMode();
  }
  update({ viewport: t }) {
    (this.#D.commitOrRemove(), this.#Rh());
    const e = this.viewport.rotation,
      i = t.rotation;
    if (((this.viewport = t), dt(this.div, { rotation: i }), e !== i))
      for (const s of this.#xh.values()) s.rotate(i);
  }
  get pageDimensions() {
    const { pageWidth: t, pageHeight: e } = this.viewport.rawDims;
    return [t, e];
  }
  get scale() {
    return this.#D.viewParameters.realScale;
  }
}
class fn {
  #da = null;
  #Nh = new Map();
  #Uh = new Map();
  static #O = 0;
  setParent(t) {
    if (this.#da) {
      if (this.#da !== t) {
        if (this.#Nh.size > 0)
          for (const e of this.#Nh.values()) (e.remove(), t.append(e));
        this.#da = t;
      }
    } else this.#da = t;
  }
  static get _svgFactory() {
    return E(this, "_svgFactory", new gs());
  }
  static #zh(t, [e, i, s, n]) {
    const { style: r } = t;
    ((r.top = 100 * i + "%"),
      (r.left = 100 * e + "%"),
      (r.width = 100 * s + "%"),
      (r.height = 100 * n + "%"));
  }
  #Hh() {
    const t = fn._svgFactory.create(1, 1, !0);
    return (this.#da.append(t), t.setAttribute("aria-hidden", !0), t);
  }
  #jh(t, e) {
    const i = fn._svgFactory.createElement("clipPath");
    t.append(i);
    const s = `clip_${e}`;
    (i.setAttribute("id", s),
      i.setAttribute("clipPathUnits", "objectBoundingBox"));
    const n = fn._svgFactory.createElement("use");
    return (
      i.append(n),
      n.setAttribute("href", `#${e}`),
      n.classList.add("clip"),
      s
    );
  }
  #Gh(t, e) {
    for (const [i, s] of Object.entries(e))
      null === s ? t.removeAttribute(i) : t.setAttribute(i, s);
  }
  draw(t, e = !1, i = !1) {
    const s = fn.#O++,
      n = this.#Hh(),
      r = fn._svgFactory.createElement("defs");
    n.append(r);
    const a = fn._svgFactory.createElement("path");
    r.append(a);
    const o = `path_${s}`;
    (a.setAttribute("id", o),
      a.setAttribute("vector-effect", "non-scaling-stroke"),
      e && this.#Uh.set(s, a));
    const l = i ? this.#jh(r, o) : null,
      h = fn._svgFactory.createElement("use");
    return (
      n.append(h),
      h.setAttribute("href", `#${o}`),
      this.updateProperties(n, t),
      this.#Nh.set(s, n),
      { id: s, clipPathId: `url(#${l})` }
    );
  }
  drawOutline(t, e) {
    const i = fn.#O++,
      s = this.#Hh(),
      n = fn._svgFactory.createElement("defs");
    s.append(n);
    const r = fn._svgFactory.createElement("path");
    n.append(r);
    const a = `path_${i}`;
    let o;
    if (
      (r.setAttribute("id", a),
      r.setAttribute("vector-effect", "non-scaling-stroke"),
      e)
    ) {
      const t = fn._svgFactory.createElement("mask");
      (n.append(t),
        (o = `mask_${i}`),
        t.setAttribute("id", o),
        t.setAttribute("maskUnits", "objectBoundingBox"));
      const e = fn._svgFactory.createElement("rect");
      (t.append(e),
        e.setAttribute("width", "1"),
        e.setAttribute("height", "1"),
        e.setAttribute("fill", "white"));
      const s = fn._svgFactory.createElement("use");
      (t.append(s),
        s.setAttribute("href", `#${a}`),
        s.setAttribute("stroke", "none"),
        s.setAttribute("fill", "black"),
        s.setAttribute("fill-rule", "nonzero"),
        s.classList.add("mask"));
    }
    const l = fn._svgFactory.createElement("use");
    (s.append(l),
      l.setAttribute("href", `#${a}`),
      o && l.setAttribute("mask", `url(#${o})`));
    const h = l.cloneNode();
    return (
      s.append(h),
      l.classList.add("mainOutline"),
      h.classList.add("secondaryOutline"),
      this.updateProperties(s, t),
      this.#Nh.set(i, s),
      i
    );
  }
  finalizeDraw(t, e) {
    (this.#Uh.delete(t), this.updateProperties(t, e));
  }
  updateProperties(t, e) {
    if (!e) return;
    const { root: i, bbox: s, rootClass: n, path: r } = e,
      a = "number" == typeof t ? this.#Nh.get(t) : t;
    if (a) {
      if ((i && this.#Gh(a, i), s && fn.#zh(a, s), n)) {
        const { classList: t } = a;
        for (const [e, i] of Object.entries(n)) t.toggle(e, i);
      }
      if (r) {
        const t = a.firstElementChild.firstElementChild;
        this.#Gh(t, r);
      }
    }
  }
  updateParent(t, e) {
    if (e === this) return;
    const i = this.#Nh.get(t);
    i && (e.#da.append(i), this.#Nh.delete(t), e.#Nh.set(t, i));
  }
  remove(t) {
    (this.#Uh.delete(t),
      null !== this.#da && (this.#Nh.get(t).remove(), this.#Nh.delete(t)));
  }
  destroy() {
    this.#da = null;
    for (const t of this.#Nh.values()) t.remove();
    (this.#Nh.clear(), this.#Uh.clear());
  }
}
((globalThis._pdfjsTestingUtils = { HighlightOutliner: Js }),
  (globalThis.pdfjsLib = {
    AbortException: k,
    AnnotationEditorLayer: mn,
    AnnotationEditorParamsType: h,
    AnnotationEditorType: l,
    AnnotationEditorUIManager: Ft,
    AnnotationLayer: Ws,
    AnnotationMode: a,
    AnnotationType: u,
    applyOpacity: ft,
    build: os,
    ColorPicker: ls,
    createValidAbsoluteUrl: A,
    CSSConstants: mt,
    DOMSVGFactory: gs,
    DrawLayer: fn,
    FeatureTest: R,
    fetchData: K,
    findContrastColor: xt,
    getDocument: Ji,
    getFilenameFromUrl: tt,
    getPdfFilenameFromUrl: et,
    getRGB: lt,
    getUuid: U,
    getXfaPageViewport: ot,
    GlobalWorkerOptions: mi,
    ImageKind: d,
    InvalidPDFException: M,
    isDataScheme: Q,
    isPdfFile: Z,
    isValidExplicitDest: se,
    makeArr: H,
    makeMap: j,
    makeObj: G,
    MathClamp: V,
    noContextMenu: nt,
    normalizeUnicode: N,
    OPS: g,
    OutputScale: ut,
    PasswordResponses: m,
    PDFDataRangeTransport: Zi,
    PDFDateString: at,
    PDFWorker: is,
    PermissionFlag: c,
    PixelsPerInch: q,
    RenderingCancelledException: J,
    renderRichText: St,
    ResponseException: D,
    setLayerDimensions: dt,
    shadow: E,
    SignatureExtractor: cn,
    stopEvent: rt,
    SupportedImageMimeTypes: pt,
    TextLayer: Yi,
    TouchManager: Nt,
    updateUrlHash: x,
    Util: F,
    VerbosityLevel: p,
    version: as,
    XfaLayer: $,
  }));
export {
  k as AbortException,
  mn as AnnotationEditorLayer,
  h as AnnotationEditorParamsType,
  l as AnnotationEditorType,
  Ft as AnnotationEditorUIManager,
  Ws as AnnotationLayer,
  a as AnnotationMode,
  u as AnnotationType,
  mt as CSSConstants,
  ls as ColorPicker,
  gs as DOMSVGFactory,
  fn as DrawLayer,
  R as FeatureTest,
  mi as GlobalWorkerOptions,
  d as ImageKind,
  M as InvalidPDFException,
  V as MathClamp,
  g as OPS,
  ut as OutputScale,
  Zi as PDFDataRangeTransport,
  at as PDFDateString,
  is as PDFWorker,
  m as PasswordResponses,
  c as PermissionFlag,
  q as PixelsPerInch,
  J as RenderingCancelledException,
  D as ResponseException,
  cn as SignatureExtractor,
  pt as SupportedImageMimeTypes,
  Yi as TextLayer,
  Nt as TouchManager,
  F as Util,
  p as VerbosityLevel,
  $ as XfaLayer,
  ft as applyOpacity,
  os as build,
  A as createValidAbsoluteUrl,
  K as fetchData,
  xt as findContrastColor,
  Ji as getDocument,
  tt as getFilenameFromUrl,
  et as getPdfFilenameFromUrl,
  lt as getRGB,
  U as getUuid,
  ot as getXfaPageViewport,
  Q as isDataScheme,
  Z as isPdfFile,
  se as isValidExplicitDest,
  H as makeArr,
  j as makeMap,
  G as makeObj,
  nt as noContextMenu,
  N as normalizeUnicode,
  St as renderRichText,
  dt as setLayerDimensions,
  E as shadow,
  rt as stopEvent,
  x as updateUrlHash,
  as as version,
};
