use wasm_bindgen::prelude::*;
use js_sys::Date;

#[wasm_bindgen]
pub fn heavy(ms: u32) {
    let start = Date::now();
    let end   = start + ms as f64;

    // spin until time passes – cannot be optimized out
    while Date::now() < end {
        // empty; JS Date() calls prevent elimination
    }
}
