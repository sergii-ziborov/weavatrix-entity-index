var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// build/index.js
import { WorkerEntrypoint as ht } from "cloudflare:workers";
import K from "./102b4ae736846f9870fd0df43d9f9b865e55c8da-index_bg.wasm";
var H = globalThis.__worker_init_state = { criticalError: false, instanceId: 0 };
var x = class {
  static {
    __name(this, "x");
  }
  __destroy_into_raw() {
    let t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, it.unregister(this), t;
  }
  free() {
    let t = this.__destroy_into_raw();
    s();
    try {
      _.__wbg_containerstartupoptions_free(t, 0);
    } catch (e) {
      o(e);
    }
  }
  get enableInternet() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_containerstartupoptions_enableInternet(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t === 16777215 ? void 0 : t !== 0;
  }
  get entrypoint() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_containerstartupoptions_entrypoint(this.__wbg_ptr);
    } catch (r) {
      o(r);
    }
    var e = ut(t[0], t[1]);
    return _.__wbindgen_free(t[0], t[1] * 4, 4), e;
  }
  get env() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_containerstartupoptions_env(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t;
  }
  set enableInternet(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_containerstartupoptions_enableInternet(this.__wbg_ptr, u(t) ? 16777215 : t ? 1 : 0);
    } catch (e) {
      o(e);
    }
  }
  set entrypoint(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let e = lt(t, _.__wbindgen_malloc), r = g;
    s();
    try {
      _.__wbg_set_containerstartupoptions_entrypoint(this.__wbg_ptr, e, r);
    } catch (i) {
      o(i);
    }
  }
  set env(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_containerstartupoptions_env(this.__wbg_ptr, t);
    } catch (e) {
      o(e);
    }
  }
};
Symbol.dispose && (x.prototype[Symbol.dispose] = x.prototype.free);
var v = class {
  static {
    __name(this, "v");
  }
  __destroy_into_raw() {
    let t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ot.unregister(this), t;
  }
  free() {
    let t = this.__destroy_into_raw();
    s();
    try {
      _.__wbg_intounderlyingbytesource_free(t, 0);
    } catch (e) {
      o(e);
    }
  }
  get autoAllocateChunkSize() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.intounderlyingbytesource_autoAllocateChunkSize(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t >>> 0;
  }
  cancel() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t = this.__destroy_into_raw();
    s();
    try {
      _.intounderlyingbytesource_cancel(t);
    } catch (e) {
      o(e);
    }
  }
  pull(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let e;
    s();
    try {
      e = _.intounderlyingbytesource_pull(this.__wbg_ptr, t);
    } catch (r) {
      o(r);
    }
    return e;
  }
  start(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.intounderlyingbytesource_start(this.__wbg_ptr, t);
    } catch (e) {
      o(e);
    }
  }
  get type() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.intounderlyingbytesource_type(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return _t[t];
  }
};
Symbol.dispose && (v.prototype[Symbol.dispose] = v.prototype.free);
var I = class {
  static {
    __name(this, "I");
  }
  __destroy_into_raw() {
    let t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, st.unregister(this), t;
  }
  free() {
    let t = this.__destroy_into_raw();
    s();
    try {
      _.__wbg_intounderlyingsink_free(t, 0);
    } catch (e) {
      o(e);
    }
  }
  abort(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let e = this.__destroy_into_raw(), r;
    s();
    try {
      r = _.intounderlyingsink_abort(e, t);
    } catch (i) {
      o(i);
    }
    return r;
  }
  close() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t = this.__destroy_into_raw(), e;
    s();
    try {
      e = _.intounderlyingsink_close(t);
    } catch (r) {
      o(r);
    }
    return e;
  }
  write(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let e;
    s();
    try {
      e = _.intounderlyingsink_write(this.__wbg_ptr, t);
    } catch (r) {
      o(r);
    }
    return e;
  }
};
Symbol.dispose && (I.prototype[Symbol.dispose] = I.prototype.free);
var E = class {
  static {
    __name(this, "E");
  }
  __destroy_into_raw() {
    let t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ct.unregister(this), t;
  }
  free() {
    let t = this.__destroy_into_raw();
    s();
    try {
      _.__wbg_intounderlyingsource_free(t, 0);
    } catch (e) {
      o(e);
    }
  }
  cancel() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t = this.__destroy_into_raw();
    s();
    try {
      _.intounderlyingsource_cancel(t);
    } catch (e) {
      o(e);
    }
  }
  pull(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let e;
    s();
    try {
      e = _.intounderlyingsource_pull(this.__wbg_ptr, t);
    } catch (r) {
      o(r);
    }
    return e;
  }
};
Symbol.dispose && (E.prototype[Symbol.dispose] = E.prototype.free);
var F = class {
  static {
    __name(this, "F");
  }
  __destroy_into_raw() {
    let t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, at.unregister(this), t;
  }
  free() {
    let t = this.__destroy_into_raw();
    s();
    try {
      _.__wbg_minifyconfig_free(t, 0);
    } catch (e) {
      o(e);
    }
  }
  get css() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_minifyconfig_css(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t !== 0;
  }
  get html() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_minifyconfig_html(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t !== 0;
  }
  get js() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_minifyconfig_js(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t !== 0;
  }
  set css(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_minifyconfig_css(this.__wbg_ptr, t);
    } catch (e) {
      o(e);
    }
  }
  set html(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_minifyconfig_html(this.__wbg_ptr, t);
    } catch (e) {
      o(e);
    }
  }
  set js(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_minifyconfig_js(this.__wbg_ptr, t);
    } catch (e) {
      o(e);
    }
  }
};
Symbol.dispose && (F.prototype[Symbol.dispose] = F.prototype.free);
var R = class {
  static {
    __name(this, "R");
  }
  __destroy_into_raw() {
    let t = this.__wbg_ptr;
    return this.__wbg_ptr = 0, ft.unregister(this), t;
  }
  free() {
    let t = this.__destroy_into_raw();
    s();
    try {
      _.__wbg_r2range_free(t, 0);
    } catch (e) {
      o(e);
    }
  }
  get length() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_r2range_length(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t[0] === 0 ? void 0 : t[1];
  }
  get offset() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_r2range_offset(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t[0] === 0 ? void 0 : t[1];
  }
  get suffix() {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    let t;
    s();
    try {
      t = _.__wbg_get_r2range_suffix(this.__wbg_ptr);
    } catch (e) {
      o(e);
    }
    return t[0] === 0 ? void 0 : t[1];
  }
  set length(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_r2range_length(this.__wbg_ptr, !u(t), u(t) ? 0 : t);
    } catch (e) {
      o(e);
    }
  }
  set offset(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_r2range_offset(this.__wbg_ptr, !u(t), u(t) ? 0 : t);
    } catch (e) {
      o(e);
    }
  }
  set suffix(t) {
    if (this.__wbg_inst !== void 0 && this.__wbg_inst !== c) throw new Error("Invalid stale object from previous Wasm instance");
    s();
    try {
      _.__wbg_set_r2range_suffix(this.__wbg_ptr, !u(t), u(t) ? 0 : t);
    } catch (e) {
      o(e);
    }
  }
};
Symbol.dispose && (R.prototype[Symbol.dispose] = R.prototype.free);
function T() {
  c++, p = null, S = null, A = null, typeof numBytesDecoded < "u" && (numBytesDecoded = 0), typeof g < "u" && (g = 0), B = false, O = false, q = new WebAssembly.Instance(K, Z()), _ = q.exports, _.__wbindgen_start();
}
__name(T, "T");
function Q() {
  let n;
  s();
  try {
    n = _.__worker_init_state();
  } catch (t) {
    o(t);
  }
  return n;
}
__name(Q, "Q");
function X(n, t, e) {
  let r;
  s();
  try {
    r = _.fetch(n, t, e);
  } catch (i) {
    o(i);
  }
  return r;
}
__name(X, "X");
function Y() {
  s();
  try {
    _.init();
  } catch (n) {
    o(n);
  }
}
__name(Y, "Y");
function Z() {
  return { __proto__: null, "./index_bg.js": { __proto__: null, __wbg_Error_408e67f47ca7b58b: /* @__PURE__ */ __name(function(t, e) {
    return Error(y(t, e));
  }, "__wbg_Error_408e67f47ca7b58b"), __wbg_String_8564e559799eccda: /* @__PURE__ */ __name(function(t, e) {
    let r = String(e), i = W(r, _.__wbindgen_malloc, _.__wbindgen_realloc), f = g;
    l().setInt32(t + 4, f, true), l().setInt32(t + 0, i, true);
  }, "__wbg_String_8564e559799eccda"), __wbg___wbindgen_boolean_get_c9c83ebd41b34df3: /* @__PURE__ */ __name(function(t) {
    let e = t, r = typeof e == "boolean" ? e : void 0;
    return u(r) ? 16777215 : r ? 1 : 0;
  }, "__wbg___wbindgen_boolean_get_c9c83ebd41b34df3"), __wbg___wbindgen_debug_string_a57024b9c6e4a48b: /* @__PURE__ */ __name(function(t, e) {
    let r = D(e), i = W(r, _.__wbindgen_malloc, _.__wbindgen_realloc), f = g;
    l().setInt32(t + 4, f, true), l().setInt32(t + 0, i, true);
  }, "__wbg___wbindgen_debug_string_a57024b9c6e4a48b"), __wbg___wbindgen_in_ac983077f137f2e6: /* @__PURE__ */ __name(function(t, e) {
    return t in e;
  }, "__wbg___wbindgen_in_ac983077f137f2e6"), __wbg___wbindgen_is_function_5e4570eb24ffa122: /* @__PURE__ */ __name(function(t) {
    return typeof t == "function";
  }, "__wbg___wbindgen_is_function_5e4570eb24ffa122"), __wbg___wbindgen_is_null_or_undefined_d3f0c1e48e6f1b85: /* @__PURE__ */ __name(function(t) {
    return t == null;
  }, "__wbg___wbindgen_is_null_or_undefined_d3f0c1e48e6f1b85"), __wbg___wbindgen_is_object_a2790eb24c211ea0: /* @__PURE__ */ __name(function(t) {
    let e = t;
    return typeof e == "object" && e !== null;
  }, "__wbg___wbindgen_is_object_a2790eb24c211ea0"), __wbg___wbindgen_is_undefined_6cff064c44e0d823: /* @__PURE__ */ __name(function(t) {
    return t === void 0;
  }, "__wbg___wbindgen_is_undefined_6cff064c44e0d823"), __wbg___wbindgen_jsval_loose_eq_acf2776254a8d832: /* @__PURE__ */ __name(function(t, e) {
    return t == e;
  }, "__wbg___wbindgen_jsval_loose_eq_acf2776254a8d832"), __wbg___wbindgen_number_get_136b9679cab35cfb: /* @__PURE__ */ __name(function(t, e) {
    let r = e, i = typeof r == "number" ? r : void 0;
    l().setFloat64(t + 8, u(i) ? 0 : i, true), l().setInt32(t + 0, !u(i), true);
  }, "__wbg___wbindgen_number_get_136b9679cab35cfb"), __wbg___wbindgen_reinit_eaa1836ea9a8a649: /* @__PURE__ */ __name(function() {
    O = true;
  }, "__wbg___wbindgen_reinit_eaa1836ea9a8a649"), __wbg___wbindgen_string_get_d154f1e671052120: /* @__PURE__ */ __name(function(t, e) {
    let r = e, i = typeof r == "string" ? r : void 0;
    var f = u(i) ? 0 : W(i, _.__wbindgen_malloc, _.__wbindgen_realloc), a = g;
    l().setInt32(t + 4, a, true), l().setInt32(t + 0, f, true);
  }, "__wbg___wbindgen_string_get_d154f1e671052120"), __wbg___wbindgen_throw_bb96b2010945f0bc: /* @__PURE__ */ __name(function(t, e) {
    throw new WebAssembly.Exception(C, [new Error(y(t, e))]);
  }, "__wbg___wbindgen_throw_bb96b2010945f0bc"), __wbg__wbg_cb_unref_be22cc64ae6946a0: /* @__PURE__ */ __name(function(t) {
    t._wbg_cb_unref();
  }, "__wbg__wbg_cb_unref_be22cc64ae6946a0"), __wbg_buffer_78291c0e094ccf99: /* @__PURE__ */ __name(function(t) {
    return t.buffer;
  }, "__wbg_buffer_78291c0e094ccf99"), __wbg_byobRequest_f8b1c89429b77545: /* @__PURE__ */ __name(function(t) {
    let e = t.byobRequest;
    return u(e) ? 0 : d(e);
  }, "__wbg_byobRequest_f8b1c89429b77545"), __wbg_byteLength_336bc7d303511ba0: /* @__PURE__ */ __name(function(t) {
    return t.byteLength;
  }, "__wbg_byteLength_336bc7d303511ba0"), __wbg_byteOffset_2b1d5b10453ce198: /* @__PURE__ */ __name(function(t) {
    return t.byteOffset;
  }, "__wbg_byteOffset_2b1d5b10453ce198"), __wbg_call_1c5886ab9c57d1c7: /* @__PURE__ */ __name(function(t, e) {
    return t.call(e);
  }, "__wbg_call_1c5886ab9c57d1c7"), __wbg_call_35dba3c747ad7521: /* @__PURE__ */ __name(function(t, e, r) {
    return t.call(e, r);
  }, "__wbg_call_35dba3c747ad7521"), __wbg_cause_c8c260abb3caaebd: /* @__PURE__ */ __name(function(t) {
    return t.cause;
  }, "__wbg_cause_c8c260abb3caaebd"), __wbg_cf_a20029b537f86569: /* @__PURE__ */ __name(function(t) {
    let e = t.cf;
    return u(e) ? 0 : d(e);
  }, "__wbg_cf_a20029b537f86569"), __wbg_close_72f69f5f2de2bc73: /* @__PURE__ */ __name(function(t) {
    t.close();
  }, "__wbg_close_72f69f5f2de2bc73"), __wbg_close_97cdb44c3a7878f6: /* @__PURE__ */ __name(function(t) {
    t.close();
  }, "__wbg_close_97cdb44c3a7878f6"), __wbg_done_669171204c3dcae2: /* @__PURE__ */ __name(function(t) {
    return t.done;
  }, "__wbg_done_669171204c3dcae2"), __wbg_enqueue_7d68a21eda78e72f: /* @__PURE__ */ __name(function(t, e) {
    t.enqueue(e);
  }, "__wbg_enqueue_7d68a21eda78e72f"), __wbg_error_afb37ce311f1115d: /* @__PURE__ */ __name(function(t, e) {
    console.error(t, e);
  }, "__wbg_error_afb37ce311f1115d"), __wbg_error_dd408a7b3cb542dd: /* @__PURE__ */ __name(function(t) {
    console.error(t);
  }, "__wbg_error_dd408a7b3cb542dd"), __wbg_get_6e5000bdfe2fdcdc: /* @__PURE__ */ __name(function(t, e) {
    let r = Reflect.get(t, e);
    return u(r) ? 0 : d(r);
  }, "__wbg_get_6e5000bdfe2fdcdc"), __wbg_get_d173c0308df22d37: /* @__PURE__ */ __name(function(t, e) {
    return Reflect.get(t, e);
  }, "__wbg_get_d173c0308df22d37"), __wbg_get_unchecked_e20b893aeafc3fca: /* @__PURE__ */ __name(function(t, e) {
    return t[e >>> 0];
  }, "__wbg_get_unchecked_e20b893aeafc3fca"), __wbg_get_with_ref_key_6412cf3094599694: /* @__PURE__ */ __name(function(t, e) {
    return t[e];
  }, "__wbg_get_with_ref_key_6412cf3094599694"), __wbg_headers_6dedf39f001ae99d: /* @__PURE__ */ __name(function(t) {
    return t.headers;
  }, "__wbg_headers_6dedf39f001ae99d"), __wbg_instanceId_27a130234331eb08: /* @__PURE__ */ __name(function(t) {
    return t.instanceId;
  }, "__wbg_instanceId_27a130234331eb08"), __wbg_instanceof_ArrayBuffer_993d02d2d254cad1: /* @__PURE__ */ __name(function(t) {
    let e;
    try {
      e = t instanceof ArrayBuffer;
    } catch {
      e = false;
    }
    return e;
  }, "__wbg_instanceof_ArrayBuffer_993d02d2d254cad1"), __wbg_instanceof_Error_61d8a02a0f3383a1: /* @__PURE__ */ __name(function(t) {
    let e;
    try {
      e = t instanceof Error;
    } catch {
      e = false;
    }
    return e;
  }, "__wbg_instanceof_Error_61d8a02a0f3383a1"), __wbg_instanceof_Uint8Array_f935dbb0aa7cdeed: /* @__PURE__ */ __name(function(t) {
    let e;
    try {
      e = t instanceof Uint8Array;
    } catch {
      e = false;
    }
    return e;
  }, "__wbg_instanceof_Uint8Array_f935dbb0aa7cdeed"), __wbg_isArray_6339f732981044bf: /* @__PURE__ */ __name(function(t) {
    return Array.isArray(t);
  }, "__wbg_isArray_6339f732981044bf"), __wbg_iterator_5cebbb86e33c6dd6: /* @__PURE__ */ __name(function() {
    return Symbol.iterator;
  }, "__wbg_iterator_5cebbb86e33c6dd6"), __wbg_json_bd5debe203efb637: /* @__PURE__ */ __name(function(t) {
    return t.json();
  }, "__wbg_json_bd5debe203efb637"), __wbg_length_36bd29c6848c2144: /* @__PURE__ */ __name(function(t) {
    return t.length;
  }, "__wbg_length_36bd29c6848c2144"), __wbg_length_ecfa2c63d3d0d82c: /* @__PURE__ */ __name(function(t) {
    return t.length;
  }, "__wbg_length_ecfa2c63d3d0d82c"), __wbg_message_c141d5e68716b595: /* @__PURE__ */ __name(function(t) {
    return t.message;
  }, "__wbg_message_c141d5e68716b595"), __wbg_method_c3004ada2c948f17: /* @__PURE__ */ __name(function(t, e) {
    let r = e.method, i = W(r, _.__wbindgen_malloc, _.__wbindgen_realloc), f = g;
    l().setInt32(t + 4, f, true), l().setInt32(t + 0, i, true);
  }, "__wbg_method_c3004ada2c948f17"), __wbg_name_7adfb7f7f1539878: /* @__PURE__ */ __name(function(t) {
    return t.name;
  }, "__wbg_name_7adfb7f7f1539878"), __wbg_new_358857d90afd5a2d: /* @__PURE__ */ __name(function(t, e) {
    return new Error(y(t, e));
  }, "__wbg_new_358857d90afd5a2d"), __wbg_new_77cc4f4f472aeb81: /* @__PURE__ */ __name(function(t) {
    return new Uint8Array(t);
  }, "__wbg_new_77cc4f4f472aeb81"), __wbg_new_95039e162b0c4466: /* @__PURE__ */ __name(function() {
    return new Headers();
  }, "__wbg_new_95039e162b0c4466"), __wbg_new_ebe3e0f6837f0879: /* @__PURE__ */ __name(function() {
    return new Object();
  }, "__wbg_new_ebe3e0f6837f0879"), __wbg_new_typed_cceaf62d8d95e9f2: /* @__PURE__ */ __name(function(t, e) {
    try {
      var r = { a: t, b: e }, i = /* @__PURE__ */ __name((a, b) => {
        let w = r.a;
        r.a = 0;
        try {
          return rt(w, r.b, a, b);
        } finally {
          r.a = w;
        }
      }, "i");
      return new Promise(i);
    } finally {
      r.a = 0;
    }
  }, "__wbg_new_typed_cceaf62d8d95e9f2"), __wbg_new_with_byte_offset_and_length_ff6e927f8d72f0c3: /* @__PURE__ */ __name(function(t, e, r) {
    return new Uint8Array(t, e >>> 0, r >>> 0);
  }, "__wbg_new_with_byte_offset_and_length_ff6e927f8d72f0c3"), __wbg_new_with_length_3ffc1c56427c525c: /* @__PURE__ */ __name(function(t) {
    return new Uint8Array(t >>> 0);
  }, "__wbg_new_with_length_3ffc1c56427c525c"), __wbg_new_with_opt_buffer_source_and_init_ea956d00e72aaeb7: /* @__PURE__ */ __name(function(t, e) {
    return new Response(t, e);
  }, "__wbg_new_with_opt_buffer_source_and_init_ea956d00e72aaeb7"), __wbg_new_with_opt_readable_stream_and_init_1ccadcd958ee9415: /* @__PURE__ */ __name(function(t, e) {
    return new Response(t, e);
  }, "__wbg_new_with_opt_readable_stream_and_init_1ccadcd958ee9415"), __wbg_new_with_opt_str_and_init_79a4cbb0efa211ad: /* @__PURE__ */ __name(function(t, e, r) {
    return new Response(t === 0 ? void 0 : y(t, e), r);
  }, "__wbg_new_with_opt_str_and_init_79a4cbb0efa211ad"), __wbg_next_42cf16ee0dafc9e2: /* @__PURE__ */ __name(function(t) {
    return t.next();
  }, "__wbg_next_42cf16ee0dafc9e2"), __wbg_next_8f26b64fa5e9f64b: /* @__PURE__ */ __name(function(t) {
    return t.next;
  }, "__wbg_next_8f26b64fa5e9f64b"), __wbg_prototypesetcall_de8e0d9553586985: /* @__PURE__ */ __name(function(t, e, r) {
    Uint8Array.prototype.set.call(G(t, e), r);
  }, "__wbg_prototypesetcall_de8e0d9553586985"), __wbg_queueMicrotask_ac694eae12e92dfb: /* @__PURE__ */ __name(function(t) {
    queueMicrotask(t);
  }, "__wbg_queueMicrotask_ac694eae12e92dfb"), __wbg_queueMicrotask_be5fe34a8f4cad4d: /* @__PURE__ */ __name(function(t) {
    return t.queueMicrotask;
  }, "__wbg_queueMicrotask_be5fe34a8f4cad4d"), __wbg_resolve_020f95d838c6ef25: /* @__PURE__ */ __name(function(t) {
    return Promise.resolve(t);
  }, "__wbg_resolve_020f95d838c6ef25"), __wbg_respond_f88cbcebace42068: /* @__PURE__ */ __name(function(t, e) {
    t.respond(e >>> 0);
  }, "__wbg_respond_f88cbcebace42068"), __wbg_set_8155bb79a948541b: /* @__PURE__ */ __name(function(t, e, r) {
    return Reflect.set(t, e, r);
  }, "__wbg_set_8155bb79a948541b"), __wbg_set_b9b5b5cb7b495037: /* @__PURE__ */ __name(function(t, e, r) {
    t.set(G(e, r));
  }, "__wbg_set_b9b5b5cb7b495037"), __wbg_set_criticalError_0d391f2a45c3bc42: /* @__PURE__ */ __name(function(t, e) {
    t.criticalError = e !== 0;
  }, "__wbg_set_criticalError_0d391f2a45c3bc42"), __wbg_set_e92392c4b44c5de1: /* @__PURE__ */ __name(function(t, e, r, i, f) {
    t.set(y(e, r), y(i, f));
  }, "__wbg_set_e92392c4b44c5de1"), __wbg_set_headers_f0f86971ae98d262: /* @__PURE__ */ __name(function(t, e) {
    t.headers = e;
  }, "__wbg_set_headers_f0f86971ae98d262"), __wbg_set_instanceId_9b3420954adec865: /* @__PURE__ */ __name(function(t, e) {
    t.instanceId = e >>> 0;
  }, "__wbg_set_instanceId_9b3420954adec865"), __wbg_set_status_72bec7ae976c21fb: /* @__PURE__ */ __name(function(t, e) {
    t.status = e;
  }, "__wbg_set_status_72bec7ae976c21fb"), __wbg_static_accessor_GLOBAL_THIS_466428f93b4eaa76: /* @__PURE__ */ __name(function() {
    let t = typeof globalThis > "u" ? null : globalThis;
    return u(t) ? 0 : d(t);
  }, "__wbg_static_accessor_GLOBAL_THIS_466428f93b4eaa76"), __wbg_static_accessor_GLOBAL_c7aea38d4de089bc: /* @__PURE__ */ __name(function() {
    let t = typeof global > "u" ? null : global;
    return u(t) ? 0 : d(t);
  }, "__wbg_static_accessor_GLOBAL_c7aea38d4de089bc"), __wbg_static_accessor_INIT_STATE_35966a05809b7176: /* @__PURE__ */ __name(function() {
    return H;
  }, "__wbg_static_accessor_INIT_STATE_35966a05809b7176"), __wbg_static_accessor_SELF_42d4fae05e59267a: /* @__PURE__ */ __name(function() {
    let t = typeof self > "u" ? null : self;
    return u(t) ? 0 : d(t);
  }, "__wbg_static_accessor_SELF_42d4fae05e59267a"), __wbg_static_accessor_WINDOW_e0db14a0eba6a812: /* @__PURE__ */ __name(function() {
    let t = typeof window > "u" ? null : window;
    return u(t) ? 0 : d(t);
  }, "__wbg_static_accessor_WINDOW_e0db14a0eba6a812"), __wbg_then_7026b513a94278a8: /* @__PURE__ */ __name(function(t, e) {
    return t.then(e);
  }, "__wbg_then_7026b513a94278a8"), __wbg_then_72819b8d4e081fb5: /* @__PURE__ */ __name(function(t, e, r) {
    return t.then(e, r);
  }, "__wbg_then_72819b8d4e081fb5"), __wbg_url_3e90676c7072325d: /* @__PURE__ */ __name(function(t, e) {
    let r = e.url, i = W(r, _.__wbindgen_malloc, _.__wbindgen_realloc), f = g;
    l().setInt32(t + 4, f, true), l().setInt32(t + 0, i, true);
  }, "__wbg_url_3e90676c7072325d"), __wbg_value_1e2369fab29b420e: /* @__PURE__ */ __name(function(t) {
    return t.value;
  }, "__wbg_value_1e2369fab29b420e"), __wbg_view_7685fe4b2845c5b6: /* @__PURE__ */ __name(function(t) {
    let e = t.view;
    return u(e) ? 0 : d(e);
  }, "__wbg_view_7685fe4b2845c5b6"), __wbindgen_cast_0000000000000001: /* @__PURE__ */ __name(function(t, e) {
    return bt(t, e, nt);
  }, "__wbindgen_cast_0000000000000001"), __wbindgen_cast_0000000000000002: /* @__PURE__ */ __name(function(t, e) {
    return y(t, e);
  }, "__wbindgen_cast_0000000000000002"), __wbindgen_init_externref_table: /* @__PURE__ */ __name(function() {
    let t = _.__wbindgen_externrefs, e = t.grow(4);
    t.set(0, void 0), t.set(e + 0, void 0), t.set(e + 1, null), t.set(e + 2, true), t.set(e + 3, false);
  }, "__wbindgen_init_externref_table"), __wbindgen_jstag: WebAssembly.JSTag, __wbindgen_rethrow_critical: /* @__PURE__ */ __name(function(t) {
    throw new Error("Critical error", { cause: t });
  }, "__wbindgen_rethrow_critical") } };
}
__name(Z, "Z");
var C = new WebAssembly.Tag({ parameters: ["externref"] });
var L;
var B = false;
function tt() {
  B = true;
  try {
    let n = $()[_.__abort_handler.value / 4];
    n && _.__wbindgen_export.get(n)();
  } catch {
  }
}
__name(tt, "tt");
function o(n) {
  throw n instanceof WebAssembly.Exception && n.is(C) ? n.getArg(C, 0) : ($()[L] = 1, tt(), n);
}
__name(o, "o");
function s() {
  if (L ??= _.__instance_terminated.value / 4, $()[L]) {
    if (B || tt(), O) {
      T();
      return;
    }
    throw new Error("Module terminated");
  } else O && T();
}
__name(s, "s");
function nt(n, t, e) {
  let r;
  s();
  try {
    r = _.wasm_bindgen__convert__closures_____invoke__hd19feb79b57a4ec6(n, t, e);
  } catch (i) {
    o(i);
  }
  if (r[1]) throw wt(r[0]);
}
__name(nt, "nt");
function rt(n, t, e, r) {
  s();
  try {
    _.wasm_bindgen__convert__closures_____invoke__h11cb5ccb5a5b820b(n, t, e, r);
  } catch (i) {
    o(i);
  }
}
__name(rt, "rt");
var _t = ["bytes"];
var c = 0;
var it = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry(({ ptr: n, instance: t }) => {
  t === c && _.__wbg_containerstartupoptions_free(n, 1);
});
var ot = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry(({ ptr: n, instance: t }) => {
  t === c && _.__wbg_intounderlyingbytesource_free(n, 1);
});
var st = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry(({ ptr: n, instance: t }) => {
  t === c && _.__wbg_intounderlyingsink_free(n, 1);
});
var ct = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry(({ ptr: n, instance: t }) => {
  t === c && _.__wbg_intounderlyingsource_free(n, 1);
});
var at = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry(({ ptr: n, instance: t }) => {
  t === c && _.__wbg_minifyconfig_free(n, 1);
});
var ft = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry(({ ptr: n, instance: t }) => {
  t === c && _.__wbg_r2range_free(n, 1);
});
function d(n) {
  let t = _.__externref_table_alloc();
  return _.__wbindgen_externrefs.set(t, n), t;
}
__name(d, "d");
var J = typeof FinalizationRegistry > "u" ? { register: /* @__PURE__ */ __name(() => {
}, "register"), unregister: /* @__PURE__ */ __name(() => {
}, "unregister") } : new FinalizationRegistry((n) => {
  n.instance === c && _.__wbindgen_destroy_closure(n.a, n.b);
});
function D(n) {
  let t = typeof n;
  if (t == "number" || t == "boolean" || n == null) return `${n}`;
  if (t == "string") return `"${n}"`;
  if (t == "symbol") {
    let i = n.description;
    return i == null ? "Symbol" : `Symbol(${i})`;
  }
  if (t == "function") {
    let i = n.name;
    return typeof i == "string" && i.length > 0 ? `Function(${i})` : "Function";
  }
  if (Array.isArray(n)) {
    let i = n.length, f = "[";
    i > 0 && (f += D(n[0]));
    for (let a = 1; a < i; a++) f += ", " + D(n[a]);
    return f += "]", f;
  }
  let e = /\[object ([^\]]+)\]/.exec(toString.call(n)), r;
  if (e && e.length > 1) r = e[1];
  else return toString.call(n);
  if (r == "Object") try {
    return "Object(" + JSON.stringify(n) + ")";
  } catch {
    return "Object";
  }
  return n instanceof Error ? `${n.name}: ${n.message}
${n.stack}` : r;
}
__name(D, "D");
function ut(n, t) {
  n = n >>> 0;
  let e = l(), r = [];
  for (let i = n; i < n + 4 * t; i += 4) r.push(_.__wbindgen_externrefs.get(e.getUint32(i, true)));
  return _.__externref_drop_slice(n, t), r;
}
__name(ut, "ut");
function G(n, t) {
  return n = n >>> 0, k().subarray(n / 1, n / 1 + t);
}
__name(G, "G");
var p = null;
function l() {
  return (p === null || p.buffer.detached === true || p.buffer.detached === void 0 && p.buffer !== _.memory.buffer) && (p = new DataView(_.memory.buffer)), p;
}
__name(l, "l");
var S = null;
function $() {
  return (S === null || S.byteLength === 0) && (S = new Int32Array(_.memory.buffer)), S;
}
__name($, "$");
function y(n, t) {
  return gt(n >>> 0, t);
}
__name(y, "y");
var A = null;
function k() {
  return (A === null || A.byteLength === 0) && (A = new Uint8Array(_.memory.buffer)), A;
}
__name(k, "k");
function u(n) {
  return n == null;
}
__name(u, "u");
function bt(n, t, e) {
  let r = { a: n, b: t, cnt: 1, instance: c }, i = /* @__PURE__ */ __name((...f) => {
    if (r.instance !== c) throw new Error("Cannot invoke closure from previous WASM instance");
    r.cnt++;
    let a = r.a;
    r.a = 0;
    try {
      return e(a, r.b, ...f);
    } finally {
      r.a = a, i._wbg_cb_unref();
    }
  }, "i");
  return i._wbg_cb_unref = () => {
    --r.cnt === 0 && (_.__wbindgen_destroy_closure(r.a, r.b), r.a = 0, J.unregister(r));
  }, J.register(i, r, r), i;
}
__name(bt, "bt");
function lt(n, t) {
  let e = t(n.length * 4, 4) >>> 0;
  for (let r = 0; r < n.length; r++) {
    let i = d(n[r]);
    l().setUint32(e + 4 * r, i, true);
  }
  return g = n.length, e;
}
__name(lt, "lt");
function W(n, t, e) {
  if (e === void 0) {
    let b = z.encode(n), w = t(b.length, 1) >>> 0;
    return k().subarray(w, w + b.length).set(b), g = b.length, w;
  }
  let r = n.length, i = t(r, 1) >>> 0, f = k(), a = 0;
  for (; a < r; a++) {
    let b = n.charCodeAt(a);
    if (b > 127) break;
    f[i + a] = b;
  }
  if (a !== r) {
    a !== 0 && (n = n.slice(a)), i = e(i, r, r = a + n.length * 3, 1) >>> 0;
    let b = k().subarray(i + a, i + r), w = z.encodeInto(n, b);
    a += w.written, i = e(i, r, a, 1) >>> 0;
  }
  return g = a, i;
}
__name(W, "W");
var O = false;
function wt(n) {
  let t = _.__wbindgen_externrefs.get(n);
  return _.__externref_table_dealloc(n), t;
}
__name(wt, "wt");
var et = new TextDecoder("utf-8", { ignoreBOM: true, fatal: true });
et.decode();
function gt(n, t) {
  return et.decode(k().subarray(n, n + t));
}
__name(gt, "gt");
var z = new TextEncoder();
"encodeInto" in z || (z.encodeInto = function(n, t) {
  let e = z.encode(n);
  return t.set(e), { read: n.length, written: e.length };
});
var g = 0;
var q = new WebAssembly.Instance(K, Z());
var _ = q.exports;
_.__wbindgen_start();
Error.stackTraceLimit = 100;
var h = Q();
function N() {
  h.criticalError && (console.log("Reinitializing Wasm application"), T(), h.criticalError = false, h.instanceId++);
}
__name(N, "N");
addEventListener("error", (n) => {
  V(n.error);
});
function V(n) {
  n instanceof WebAssembly.RuntimeError && (console.error("Critical", n), h.criticalError = true);
}
__name(V, "V");
var P = class extends ht {
  static {
    __name(this, "P");
  }
};
P.prototype.fetch = function(t) {
  return X.call(this, t, this.env, this.ctx);
};
P.prototype.init = Y;
var yt = { set: /* @__PURE__ */ __name((n, t, e, r) => Reflect.set(n.instance, t, e, r), "set"), has: /* @__PURE__ */ __name((n, t) => Reflect.has(n.instance, t), "has"), deleteProperty: /* @__PURE__ */ __name((n, t) => Reflect.deleteProperty(n.instance, t), "deleteProperty"), apply: /* @__PURE__ */ __name((n, t, e) => Reflect.apply(n.instance, t, e), "apply"), construct: /* @__PURE__ */ __name((n, t, e) => Reflect.construct(n.instance, t, e), "construct"), getPrototypeOf: /* @__PURE__ */ __name((n) => Reflect.getPrototypeOf(n.instance), "getPrototypeOf"), setPrototypeOf: /* @__PURE__ */ __name((n, t) => Reflect.setPrototypeOf(n.instance, t), "setPrototypeOf"), isExtensible: /* @__PURE__ */ __name((n) => Reflect.isExtensible(n.instance), "isExtensible"), preventExtensions: /* @__PURE__ */ __name((n) => Reflect.preventExtensions(n.instance), "preventExtensions"), getOwnPropertyDescriptor: /* @__PURE__ */ __name((n, t) => Reflect.getOwnPropertyDescriptor(n.instance, t), "getOwnPropertyDescriptor"), defineProperty: /* @__PURE__ */ __name((n, t, e) => Reflect.defineProperty(n.instance, t, e), "defineProperty"), ownKeys: /* @__PURE__ */ __name((n) => Reflect.ownKeys(n.instance), "ownKeys") };
var m = { construct(n, t, e) {
  try {
    N();
    let r = { instance: Reflect.construct(n, t, e), instanceId: h.instanceId, ctor: n, args: t, newTarget: e };
    return new Proxy(r, { ...yt, get(i, f, a) {
      i.instanceId !== h.instanceId && (i.instance = Reflect.construct(i.ctor, i.args, i.newTarget), i.instanceId = h.instanceId);
      let b = Reflect.get(i.instance, f, a);
      return typeof b != "function" ? b : b.constructor === Function ? new Proxy(b, { apply(w, M, U) {
        N();
        try {
          return w.apply(M, U);
        } catch (j) {
          throw V(j), j;
        }
      } }) : new Proxy(b, { async apply(w, M, U) {
        N();
        try {
          return await w.apply(M, U);
        } catch (j) {
          throw V(j), j;
        }
      } });
    } });
  } catch (r) {
    throw h.criticalError = true, r;
  }
} };
var It = new Proxy(P, m);
var Et = new Proxy(x, m);
var Ft = new Proxy(v, m);
var Rt = new Proxy(I, m);
var jt = new Proxy(E, m);
var Wt = new Proxy(F, m);
var St = new Proxy(R, m);

// ../../applydjin/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../applydjin/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-rWHynz/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = It;

// ../../applydjin/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-rWHynz/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  Et as ContainerStartupOptions,
  Ft as IntoUnderlyingByteSource,
  Rt as IntoUnderlyingSink,
  jt as IntoUnderlyingSource,
  Wt as MinifyConfig,
  St as R2Range,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=shim.js.map
