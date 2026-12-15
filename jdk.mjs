// node jdk.mjs — JDK 17+, chỉ dùng với tệp mẫu đã kiểm duyệt.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const binary = name => process.env.JAVA_HOME ? resolve(process.env.JAVA_HOME, 'bin', name) : name
const read = path => readFileSync(new URL(`./src/${path}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const options = { encoding: 'utf8', timeout: 15000, maxBuffer: 65536, windowsHide: true }
console.log(execFileSync(binary('javac'), ['-version'], options).trim())
console.log(execFileSync(binary('java'), ['--version'], options).trim())

// Áp dụng hướng dẫn sửa vào bản sao tạm để kiểm chứng cả outputs[2].
const fixes = {
  1: ['codes[i] == scanned', 'codes[i].equals(scanned)'],
  2: ['count >= available', 'count > available'],
  3: ['BookCopy second = first;', 'BookCopy second = new BookCopy();'],
  4: ['if (!borrowed) return false;\n        borrowed = true;', 'if (!borrowed) return false;\n        borrowed = false;'],
  5: ['String kind(int issue)', '@Override String kind()'],
  6: ['int days(int issue)', '@Override int days()'],
  7: ['seen.add(title)', 'seen.add(id)'],
  8: ['quota--;\n        if (!"A1".equals(code)) {\n            throw new IllegalArgumentException("Sai mã: " + code);\n        }', 'if (!"A1".equals(code)) {\n            throw new IllegalArgumentException("Sai mã: " + code);\n        }\n        quota--;'],
  9: ['int count = in.readInt();\n            int id = in.readInt();', 'int id = in.readInt();\n            int count = in.readInt();'],
  10: ['borrowed = false; return "LOCKED";', 'return "LOCKED";'],
  11: ['boolean ok = copy.borrow();\n        if (!cardValid) return "INVALID";', 'if (!cardValid) return "INVALID";\n        boolean ok = copy.borrow();'],
}

let total = 0, passed = 0
function check(label, code, expected) {
  total++
  const cwd = mkdtempSync(join(tmpdir(), 'fit4007-'))
  try {
    writeFileSync(join(cwd, 'Main.java'), code)
    execFileSync(binary('javac'), ['-encoding', 'UTF-8', '-proc:none', '-cp', '.', 'Main.java'], { ...options, cwd })
    const stdout = execFileSync(binary('java'), ['-Xmx64m', '-Dfile.encoding=UTF-8', '-cp', '.', 'Main'], { ...options, cwd, timeout: 5000 })
    assert.equal(stdout.replaceAll('\r\n', '\n').trim(), expected)
    passed++
    console.log(`Đạt ${label}`)
  } catch (error) {
    console.error(`Lỗi ${label}: ${error.message}`)
    process.exitCode = 1
  } finally {
    rmSync(cwd, { recursive: true, force: true, maxRetries: 3 })
  }
}

for (let n = 1; n <= 11; n++) {
  const week = `w${n}`
  const { outputs, wrong } = JSON.parse(read(`${week}/data.json`))
  const first = read(`${week}/1.java`)
  const buggy = read(`${week}/3.java`)
  assert.notEqual(wrong, outputs[2], `${week}: ví dụ sai phải làm lộ lỗi`)
  check(`${week}/1`, first, outputs[0])
  check(`${week}/2`, read(`${week}/2.java`), outputs[1])
  check(`${week}/3 (lỗi logic)`, buggy, wrong)
  check(`${week}/3 (sau sửa)`, buggy.replace(...fixes[n]), outputs[2])
  if (n === 4) {
    assert.equal(outputs[0], 'true\nfalse')
    check('w4/1 (hai đối tượng)', first.replace('BookCopy b = a;', 'BookCopy b = new BookCopy();'), 'true\ntrue')
  }
}
console.log(`JDK: ${passed}/${total} ca đạt.`)
