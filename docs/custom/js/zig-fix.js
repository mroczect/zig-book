(function () {
  function run() {
    if (typeof hljs === 'undefined') { setTimeout(run, 30); return; }
    if (!hljs.getLanguage('zig')) {
      hljs.registerLanguage('zig', function (e) {
        return {
          name: 'Zig', aliases: ['zig'],
          keywords: 'pub align allowzero and asm async await break catch comptime const continue defer else enum errdefer export extern false fn for if inline noalias null or orelse packed promise resume return linksection struct suspend nosuspend noinline callconv switch test threadlocal true try undefined union unreachable usingnamespace var volatile while error',
          contains: [
            { className: 'literal', match: '(true|false|null|undefined)' },
            { className: 'string', variants: [{ begin: '"', end: '"' }, { begin: "'", end: "'" }] },
            { className: 'comment', begin: '//', end: '$' },
            { className: 'type', match: '\\b(f16|f32|f64|f128|u\\d+|i\\d+|isize|usize|comptime_int|comptime_float|bool|void|anytype|anyerror|noreturn)\\b' },
            { className: 'built_in', match: '@[_a-zA-Z][_a-zA-Z0-9]*' },
            { className: 'number', match: '\\b(0x[0-9a-fA-F_]+|0o[0-7_]+|0b[01_]+|[0-9][0-9_]*(\\.[0-9_]+)?)\\b' }
          ]
        };
      });
    }
    document.querySelectorAll('pre code').forEach(function (el) {
      if (/language-zig/.test(el.className)) hljs.highlightElement(el);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
