import { c as e, g as t } from "./index-Cx11ha55.js";
function n(e, t) {
  for (var n = 0; n < t.length; n++) {
    const o = t[n];
    if ("string" != typeof o && !Array.isArray(o))
      for (const t in o)
        if ("default" !== t && !(t in e)) {
          const n = Object.getOwnPropertyDescriptor(o, t);
          n &&
            Object.defineProperty(
              e,
              t,
              n.get ? n : { enumerable: !0, get: () => o[t] },
            );
        }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
  );
}
var o,
  r,
  a = { exports: {} },
  i =
    (o ||
      ((o = 1),
      (r = a),
      (function () {
        function t(e, t, n) {
          var o = new XMLHttpRequest();
          (o.open("GET", e),
            (o.responseType = "blob"),
            (o.onload = function () {
              s(o.response, t, n);
            }),
            (o.onerror = function () {}),
            o.send());
        }
        function n(e) {
          var t = new XMLHttpRequest();
          t.open("HEAD", e, !1);
          try {
            t.send();
          } catch (n) {}
          return 200 <= t.status && 299 >= t.status;
        }
        function o(e) {
          try {
            e.dispatchEvent(new MouseEvent("click"));
          } catch (n) {
            var t = document.createEvent("MouseEvents");
            (t.initMouseEvent(
              "click",
              !0,
              !0,
              window,
              0,
              0,
              0,
              80,
              20,
              !1,
              !1,
              !1,
              !1,
              0,
              null,
            ),
              e.dispatchEvent(t));
          }
        }
        var a =
            "object" == typeof window && window.window === window
              ? window
              : "object" == typeof self && self.self === self
                ? self
                : "object" == typeof e && e.global === e
                  ? e
                  : void 0,
          i =
            a.navigator &&
            /Macintosh/.test(navigator.userAgent) &&
            /AppleWebKit/.test(navigator.userAgent) &&
            !/Safari/.test(navigator.userAgent),
          s =
            a.saveAs ||
            ("object" != typeof window || window !== a
              ? function () {}
              : "download" in HTMLAnchorElement.prototype && !i
                ? function (e, r, i) {
                    var s = a.URL || a.webkitURL,
                      c = document.createElement("a");
                    ((r = r || e.name || "download"),
                      (c.download = r),
                      (c.rel = "noopener"),
                      "string" == typeof e
                        ? ((c.href = e),
                          c.origin === location.origin
                            ? o(c)
                            : n(c.href)
                              ? t(e, r, i)
                              : o(c, (c.target = "_blank")))
                        : ((c.href = s.createObjectURL(e)),
                          setTimeout(function () {
                            s.revokeObjectURL(c.href);
                          }, 4e4),
                          setTimeout(function () {
                            o(c);
                          }, 0)));
                  }
                : "msSaveOrOpenBlob" in navigator
                  ? function (e, r, a) {
                      if (
                        ((r = r || e.name || "download"), "string" != typeof e)
                      )
                        navigator.msSaveOrOpenBlob(
                          ((s = e),
                          void 0 === (c = a)
                            ? (c = { autoBom: !1 })
                            : "object" != typeof c && (c = { autoBom: !c }),
                          c.autoBom &&
                          /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(
                            s.type,
                          )
                            ? new Blob(["\ufeff", s], { type: s.type })
                            : s),
                          r,
                        );
                      else if (n(e)) t(e, r, a);
                      else {
                        var i = document.createElement("a");
                        ((i.href = e),
                          (i.target = "_blank"),
                          setTimeout(function () {
                            o(i);
                          }));
                      }
                      var s, c;
                    }
                  : function (e, n, o, r) {
                      if (
                        ((r = r || open("", "_blank")) &&
                          (r.document.title = r.document.body.innerText =
                            "downloading..."),
                        "string" == typeof e)
                      )
                        return t(e, n, o);
                      var s = "application/octet-stream" === e.type,
                        c = /constructor/i.test(a.HTMLElement) || a.safari,
                        l = /CriOS\/[\d]+/.test(navigator.userAgent);
                      if (
                        (l || (s && c) || i) &&
                        "undefined" != typeof FileReader
                      ) {
                        var f = new FileReader();
                        ((f.onloadend = function () {
                          var e = f.result;
                          ((e = l
                            ? e
                            : e.replace(
                                /^data:[^;]*;/,
                                "data:attachment/file;",
                              )),
                            r ? (r.location.href = e) : (location = e),
                            (r = null));
                        }),
                          f.readAsDataURL(e));
                      } else {
                        var u = a.URL || a.webkitURL,
                          d = u.createObjectURL(e);
                        (r ? (r.location = d) : (location.href = d),
                          (r = null),
                          setTimeout(function () {
                            u.revokeObjectURL(d);
                          }, 4e4));
                      }
                    });
        ((a.saveAs = s.saveAs = s), (r.exports = s));
      })()),
    a.exports);
const s = n({ __proto__: null, default: t(i) }, [i]);
export { s as F };
