// Doubly linked list used for the playlist.
// Every node knows the song before it (prev) and the song after it (next),
// so going to the next / previous song is just following a pointer.

class Node {
  constructor(song) {
    this.song = song;   // { title, artist, duration } (duration in seconds)
    this.prev = null;
    this.next = null;
  }
}

class Playlist {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null; // the song that is playing right now
    this.size = 0;
  }

  // add a song at the end of the list
  add(song) {
    const node = new Node(song);
    if (!this.head) {
      this.head = node;
      this.tail = node;
      this.current = node;
    } else {
      node.prev = this.tail;
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
    return node;
  }

  // add a song right after the one that is playing ("play next")
  addNext(song) {
    if (!this.current) return this.add(song);
    const node = new Node(song);
    node.prev = this.current;
    node.next = this.current.next;
    if (this.current.next) {
      this.current.next.prev = node;
    } else {
      this.tail = node;
    }
    this.current.next = node;
    this.size++;
    return node;
  }

  // remove one node from anywhere in the list
  remove(node) {
    if (!node) return;
    if (node.prev) node.prev.next = node.next;
    else this.head = node.next;
    if (node.next) node.next.prev = node.prev;
    else this.tail = node.prev;

    if (this.current === node) {
      // move to the next song, or the previous one if we removed the last
      this.current = node.next || node.prev;
    }
    node.prev = null;
    node.next = null;
    this.size--;
  }

  // go to the next song, returns null if we are already at the end
  playNext() {
    if (this.current && this.current.next) {
      this.current = this.current.next;
      return this.current;
    }
    return null;
  }

  playPrev() {
    if (this.current && this.current.prev) {
      this.current = this.current.prev;
      return this.current;
    }
    return null;
  }

  // swap a node with the one before it (move up in the list)
  moveUp(node) {
    const before = node.prev;
    if (!before) return false;
    this._swapWithNext(before);
    return true;
  }

  moveDown(node) {
    if (!node.next) return false;
    this._swapWithNext(node);
    return true;
  }

  // swaps node a with a.next by fixing the 4 pointers around them
  _swapWithNext(a) {
    const b = a.next;
    const before = a.prev;
    const after = b.next;

    if (before) before.next = b; else this.head = b;
    b.prev = before;
    b.next = a;
    a.prev = b;
    a.next = after;
    if (after) after.prev = a; else this.tail = a;
  }

  // shuffle with Fisher-Yates, then rebuild the links
  shuffle() {
    const nodes = this.toArray();
    for (let i = nodes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [nodes[i], nodes[j]] = [nodes[j], nodes[i]];
    }
    this.head = null;
    this.tail = null;
    for (const n of nodes) {
      n.prev = this.tail;
      n.next = null;
      if (this.tail) this.tail.next = n; else this.head = n;
      this.tail = n;
    }
  }

  // list of nodes from head to tail (handy for drawing the UI)
  toArray() {
    const out = [];
    let n = this.head;
    while (n) {
      out.push(n);
      n = n.next;
    }
    return out;
  }

  totalSeconds() {
    return this.toArray().reduce((sum, n) => sum + n.song.duration, 0);
  }
}

// so the tests can use it in node, and the browser can use it as a normal script
if (typeof module !== "undefined") {
  module.exports = { Node, Playlist };
}
