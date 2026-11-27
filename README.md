# Music Playlist

A small music playlist web app made with plain HTML, CSS and JavaScript. I built it to practice the **doubly linked list** data structure on something that actually looks like a real thing you use every day.

Every song in the playlist is a node that points to the song before it (`prev`) and the song after it (`next`). That is exactly how the next and previous buttons work: the app just follows a pointer.

## What you can do

- Next / previous song
- Add a song to the end of the playlist
- "Play next" adds a song right after the one that is playing
- Remove any song
- Move a song up or down
- Shuffle
- Click on a song to jump to it
- Switch the page between English and Arabic (button in the top corner)

No real audio is played, the progress bar only counts the length of the song. The point of the project is the data structure.

## How to run

No install needed. Download the folder and open `index.html` in your browser.

To run the tests (needs Node.js):

```
node test_playlist.js
```

## Files

| File | What it does |
| --- | --- |
| `playlist.js` | The doubly linked list (`Node` and `Playlist` classes) |
| `i18n.js` | The English and Arabic texts |
| `app.js` | Connects the list to the page (buttons, drawing, timer) |
| `index.html`, `style.css` | The page and how it looks |
| `test_playlist.js` | Tests for the linked list |

## Linked list operations

| Operation | Time |
| --- | --- |
| add to the end | O(1) |
| play next / previous | O(1) |
| remove a node (we already have it) | O(1) |
| move up / down | O(1) |
| draw the list, shuffle | O(n) |

Keeping a `tail` pointer is what makes adding to the end O(1), and having `prev` as well as `next` is what makes removing and going back O(1).

## Ideas for later

- Real audio with the HTML audio tag
- Save the playlist in localStorage
- Drag and drop to reorder
- Repeat mode (make it a circular list)

