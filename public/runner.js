// Classic adapter for the unmodified @live-codes/java-wasm worker.
const send = self.postMessage.bind(self);
let dispatch;
let ready = false;
let queue = Promise.resolve();

async function execute({code, input = ''}) {
  try {
    if (!ready) {
      send({status: 'Đang tải trình biên dịch Java…'});
      importScripts('./java/worker-java.js');
      dispatch = self.onmessage;
      self.onmessage = receive;
    }
    // Each vendor command emits one reply before its async handler returns.
    let reply;
    self.postMessage = message => { reply = message; };
    if (!ready) {
      const baseUrl = new URL('./java/teavm/', self.location.href).href;
      await dispatch({data: {cmd: 'init', baseUrl}});
      if (reply.type !== 'initialized') throw new Error(reply.error);
      ready = true;
    }
    send({status: 'Đang biên dịch và chạy…'});
    await dispatch({data: {cmd: 'run', source: code, input, mainClass: 'Main'}});
    const err = reply.stderr || reply.error || (reply.ok ? '' : 'Không thể chạy Main.java.');
    send({out: reply.stdout || '', err});
  } catch (error) {
    ready = false;
    send({out: '', err: String(error)});
  } finally {
    self.postMessage = send;
    self.onmessage = receive;
  }
}

function receive({data}) {
  queue = queue.then(() => execute(data));
}
self.onmessage = receive;
