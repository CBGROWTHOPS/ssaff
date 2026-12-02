// Microsoft Clarity — heatmaps and session recordings for SSAFF (ssaff.co).
// Loads only on the live domain, so previews and localhost aren't recorded.
const CLARITY_PROJECT_ID = "zmpi5avos5";

if (typeof window !== "undefined" && window.location.hostname.endsWith("ssaff.co")) {
  // Official Clarity loader, unchanged apart from types.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (function (c: any, l: Document, a: string, r: string, i: string) {
    c[a] =
      c[a] ||
      function () {
        // eslint-disable-next-line prefer-rest-params
        (c[a].q = c[a].q || []).push(arguments);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = "https://www.clarity.ms/tag/" + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode?.insertBefore(t, y);
  })(window, document, "clarity", "script", CLARITY_PROJECT_ID);
}
