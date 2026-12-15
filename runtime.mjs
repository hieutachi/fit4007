import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInThisContext} from 'node:vm';
import {Worker, isMainThread, parentPort} from 'node:worker_threads';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8').replace(/^\uFEFF/, '');
if (!isMainThread) {
  // Load the real scripts and Wasm as classic worker assets, without an HTTP server.
  globalThis.self = globalThis;
  globalThis.location = new URL('./public/runner.js', import.meta.url);
  globalThis.process = undefined; // TeaVM selects the fetch-based loader in a browser.
  globalThis.fetch = async url => new Response(readFileSync(new URL(url)), {
    headers: {'Content-Type': url.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream'}
  });
  globalThis.importScripts = path => runInThisContext(read('./public/' + path), {filename: path});
  globalThis.postMessage = data => parentPort.postMessage(data);
  importScripts('runner.js');
  parentPort.on('message', data => self.onmessage({data}));
} else {
  let worker = new Worker(new URL(import.meta.url));
  const main = body => `public class Main { public static void main(String[] args){${body}} }`;
  function run(code, input = '', ms = 30000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Worker deadline')), ms);
      worker.on('message', message => {
        if (!('status' in message)) {
          clearTimeout(timer);
          resolve(message);
        }
      });
      worker.once('error', error => { clearTimeout(timer); reject(error); });
      worker.postMessage({code, input});
    }).finally(() => {
      worker.removeAllListeners('message');
      worker.removeAllListeners('error');
    });
  }
  try {
    let passed = 0;
    for (let week = 1; week <= 11; week++) {
      const dir = `src/w${week}`;
      const {outputs, wrong} = JSON.parse(read(`${dir}/data.json`));
      for (const n of [1, 2, 3]) {
        const file = `${dir}/${n}.java`;
        const expected = n === 3 ? wrong : outputs[n - 1];
        const {out, err} = await run(read(file));
        if (err || out.replaceAll('\r\n', '\n').replace(/\n$/, '') !== expected) {
          console.error(file, {out, err, expected});
        } else passed++;
      }
    }
    console.log(`${passed}/33 Java examples matched`);
    assert.match((await run(main('int x=;'))).err, /Main.java:1:/);
    assert.deepEqual(await run(main('System.out.print("Đại học"); System.err.print("warning");')), {out:'Đại học', err:'warning'});
    assert.match((await run(main('throw new RuntimeException("test");'))).err, /test/);
    await assert.rejects(run(main('while(true){}'), '', 2000), /Worker deadline/);
    await worker.terminate();
    worker = new Worker(new URL(import.meta.url));
    const sum = main('java.util.Scanner s=new java.util.Scanner(System.in); System.out.println("Tổng: "+(s.nextInt()+s.nextInt()));');
    assert.deepEqual(await run(sum, '12 30\n'), {out:'Tổng: 42\n', err:''});
    console.log('Syntax, Unicode, stderr, exception, loop termination, restart and stdin passed');
    assert.equal(passed, 33);
  } finally {
    await worker.terminate();
  }
}
