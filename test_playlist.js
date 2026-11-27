// run with: node test_playlist.js
const assert = require("assert");
const { Playlist } = require("./playlist");

function song(t) {
  return { title: t, artist: "x", duration: 100 };
}

function titles(p) {
  return p.toArray().map((n) => n.song.title).join(",");
}

// checks that prev and next pointers agree with each other
function checkLinks(p) {
  const arr = p.toArray();
  assert.strictEqual(arr.length, p.size);
  for (let i = 0; i < arr.length; i++) {
    assert.strictEqual(arr[i].prev, i === 0 ? null : arr[i - 1]);
    assert.strictEqual(arr[i].next, i === arr.length - 1 ? null : arr[i + 1]);
  }
  assert.strictEqual(p.head, arr[0] || null);
  assert.strictEqual(p.tail, arr[arr.length - 1] || null);
}

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log("ok -", name);
}

test("add keeps order", () => {
  const p = new Playlist();
  p.add(song("a")); p.add(song("b")); p.add(song("c"));
  assert.strictEqual(titles(p), "a,b,c");
  checkLinks(p);
});

test("first song becomes current", () => {
  const p = new Playlist();
  p.add(song("a")); p.add(song("b"));
  assert.strictEqual(p.current.song.title, "a");
});

test("next and previous", () => {
  const p = new Playlist();
  p.add(song("a")); p.add(song("b")); p.add(song("c"));
  p.playNext();
  assert.strictEqual(p.current.song.title, "b");
  p.playNext();
  assert.strictEqual(p.current.song.title, "c");
  assert.strictEqual(p.playNext(), null);
  p.playPrev();
  assert.strictEqual(p.current.song.title, "b");
});

test("previous at the start does nothing", () => {
  const p = new Playlist();
  p.add(song("a"));
  assert.strictEqual(p.playPrev(), null);
  assert.strictEqual(p.current.song.title, "a");
});

test("addNext puts the song after the current one", () => {
  const p = new Playlist();
  p.add(song("a")); p.add(song("b"));
  p.addNext(song("z"));
  assert.strictEqual(titles(p), "a,z,b");
  checkLinks(p);
});

test("addNext when current is the last song", () => {
  const p = new Playlist();
  p.add(song("a"));
  p.addNext(song("z"));
  assert.strictEqual(titles(p), "a,z");
  assert.strictEqual(p.tail.song.title, "z");
  checkLinks(p);
});

test("remove from the middle, head and tail", () => {
  const p = new Playlist();
  const a = p.add(song("a")); const b = p.add(song("b"));
  const c = p.add(song("c")); const d = p.add(song("d"));
  p.remove(b);
  assert.strictEqual(titles(p), "a,c,d");
  p.remove(a);
  assert.strictEqual(titles(p), "c,d");
  p.remove(d);
  assert.strictEqual(titles(p), "c");
  checkLinks(p);
});

test("removing the current song moves current", () => {
  const p = new Playlist();
  const a = p.add(song("a")); p.add(song("b"));
  p.remove(a);
  assert.strictEqual(p.current.song.title, "b");
});

test("removing the last song empties the list", () => {
  const p = new Playlist();
  const a = p.add(song("a"));
  p.remove(a);
  assert.strictEqual(p.size, 0);
  assert.strictEqual(p.current, null);
  assert.strictEqual(p.head, null);
  assert.strictEqual(p.tail, null);
});

test("moveUp and moveDown", () => {
  const p = new Playlist();
  p.add(song("a")); const b = p.add(song("b")); const c = p.add(song("c"));
  p.moveUp(c);
  assert.strictEqual(titles(p), "a,c,b");
  checkLinks(p);
  p.moveUp(c);
  assert.strictEqual(titles(p), "c,a,b");
  assert.strictEqual(p.head, c);
  checkLinks(p);
  p.moveDown(b); // b is last so nothing should happen
  assert.strictEqual(titles(p), "c,a,b");
  p.moveDown(c);
  assert.strictEqual(titles(p), "a,c,b");
  checkLinks(p);
});

test("shuffle keeps all songs and valid links", () => {
  const p = new Playlist();
  for (const t of "abcdefgh") p.add(song(t));
  p.shuffle();
  assert.strictEqual(p.toArray().map((n) => n.song.title).sort().join(""), "abcdefgh");
  checkLinks(p);
});

test("total time", () => {
  const p = new Playlist();
  p.add(song("a")); p.add(song("b"));
  assert.strictEqual(p.totalSeconds(), 200);
});

console.log(passed + " tests passed");
