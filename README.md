# Node + Rust (WASM) Parallel Compute Demo

This project runs CPU-intensive work in a Rust module compiled to WebAssembly and executed inside a Node.js worker thread. The main JS thread stays free while the worker performs blocking CPU work.

### Requirements

#### Install Node.js (v18+)
Use your preferred method. Any recent version with `worker_threads` and ESM support works.

#### Install Rust (via rustup)
```

curl [https://sh.rustup.rs](https://sh.rustup.rs) -sSf | sh

```

Activate the environment:
```

source $HOME/.cargo/env

```

#### Add the WASM compilation target
```

rustup target add wasm32-unknown-unknown

```

#### Install wasm-pack
```

cargo install wasm-pack

```

### Build the Rust → WASM module

From the project root:
```

wasm-pack build --target nodejs --out-dir pkg

```

This generates:
```

pkg/ <module>.js <module>_bg.wasm

```

The Node.js target loads the WASM file directly without the browser `fetch()` path.

### Running the Node.js test

The project contains:

- `main.mjs` — JS wrapper that launches the worker
- `worker.mjs` — executes the Rust/WASM function
- `test.mjs` — runs sequential tests comparing JS blocking vs. worker execution

Run:

```

node test.mjs

```

Expected behavior:

- The JS busy-wait blocks the event loop and suppresses timer output.
- The Rust/WASM worker performs equivalent work without blocking `tick` output.

Created by [Tekki](https://tekki.no)
