/* dc-lite: renders the OOPIA page templates ({{holes}}, sc-for, sc-if, onX, ref) without the design-tool runtime. */
(function () {
  var VOID = { area: 1, base: 1, br: 1, col: 1, embed: 1, hr: 1, img: 1, input: 1, link: 1, meta: 1, source: 1, track: 1, wbr: 1 };
  var esc = function (v) {
    return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  function lookup(scope, path) {
    path = path.trim();
    if (path === 'false') return false;
    if (path === 'true') return true;
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  var ONE = /^\{\{([^}]+)\}\}$/;
  function sub(str, scope) {
    return str.replace(/\{\{([^}]+)\}\}/g, function (_, p) { var v = lookup(scope, p); return v == null ? '' : v; });
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (u) {
    var s = typeof u === 'function' ? u(this.state) : u;
    if (s == null) return;
    this.state = Object.assign({}, this.state, s);
    this.__host && this.__host.schedule();
  };
  window.DCLogic = DCLogic;

  function Host(root, tpl, comp) {
    this.root = root; this.tpl = tpl; this.comp = comp; this.fns = []; this.refs = []; this.pending = false;
    comp.__host = this;
    var self = this;
    root.addEventListener('click', function (e) {
      var el = e.target.closest && e.target.closest('[data-on-click]');
      if (!el || !root.contains(el)) return;
      var f = self.fns[+el.getAttribute('data-on-click')];
      if (typeof f === 'function') f(e);
    });
  }
  Host.prototype.schedule = function () {
    var self = this;
    if (this.pending) return;
    this.pending = true;
    (window.requestAnimationFrame || setTimeout)(function () { self.pending = false; self.render(); });
  };
  Host.prototype.html = function (nodes, scope) {
    var out = '';
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) { out += esc(sub(n.nodeValue, scope)).replace(/&quot;/g, '"'); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.tagName.toLowerCase();
      if (tag === 'sc-for') {
        var list = lookup(scope, (n.getAttribute('list') || '').replace(/^\{\{|\}\}$/g, '')) || [];
        var as = n.getAttribute('as');
        for (var j = 0; j < list.length; j++) {
          var s2 = Object.create(scope); s2[as] = list[j];
          out += this.html(n.childNodes, s2);
        }
        continue;
      }
      if (tag === 'sc-if') {
        if (lookup(scope, (n.getAttribute('value') || '').replace(/^\{\{|\}\}$/g, ''))) out += this.html(n.childNodes, scope);
        continue;
      }
      var attrs = '';
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], name = at.name, val = at.value, m = val.match(ONE);
        if (/^on[a-z]+$/.test(name) && m) {
          this.fns.push(lookup(scope, m[1]));
          attrs += ' data-' + name.replace(/^on/, 'on-') + '="' + (this.fns.length - 1) + '"';
        } else if (name === 'ref' && m) {
          this.refs.push(lookup(scope, m[1]));
          attrs += ' data-ref="' + (this.refs.length - 1) + '"';
        } else if (name.indexOf('hint-') === 0) {
          continue;
        } else {
          attrs += ' ' + name + '="' + esc(sub(val, scope)) + '"';
        }
      }
      out += '<' + tag + attrs + '>';
      if (!VOID[tag]) out += this.html(n.childNodes, scope) + '</' + tag + '>';
    }
    return out;
  };
  Host.prototype.render = function () {
    this.fns = []; this.refs = [];
    var vals = this.comp.renderVals();
    var html = this.html(this.tpl.content.childNodes, vals);
    var next = document.createElement('div');
    next.innerHTML = html;
    window.morphdom(this.root, next, {
      childrenOnly: true,
      onBeforeElUpdated: function (from, to) {
        var t = from.tagName;
        if ((t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') && from.type !== 'submit') return false;
        return !from.isEqualNode(to);
      }
    });
    var refs = this.refs, self = this;
    Array.prototype.forEach.call(this.root.querySelectorAll('[data-ref]'), function (el) {
      var f = refs[+el.getAttribute('data-ref')];
      if (typeof f === 'function') f(el);
    });
    // event indices change each render: re-stamp elements morphdom kept untouched
    void self;
  };

  window.dcMount = function (rootId, tplId, Component, props) {
    var root = document.getElementById(rootId), tpl = document.getElementById(tplId);
    var c = new Component(props || {});
    var host = new Host(root, tpl, c);
    host.render();
    c.componentDidMount && c.componentDidMount();
    window.addEventListener('pagehide', function () { c.componentWillUnmount && c.componentWillUnmount(); });
  };
})();
