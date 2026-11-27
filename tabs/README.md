# Tabs

A segmented tab bar whose active pill slides on a spring, stretching as it moves, and lands with a perimeter `hudLock`.

## Run it

```sh
python3 -m http.server 8000     # from the repo folder
# open http://localhost:8000/tabs/
```

## Use it

List the tabs as `<option>`s inside it:

```html
<script src="tabs.js"></script>
<kinetix-tabs label="Account">
  <option value="home">Home</option>
  <option value="profile">Profile</option>
  <option value="settings">Settings</option>
</kinetix-tabs>
```

```js
el.addEventListener('change', (e) => showPanel(e.detail.value));   // e.detail: { index, value, label }
el.selected = 2;     // from code: moves without the landing effects
el.value;            // the picked option's value
```

| attribute | what it sets | default |
|---|---|---|
| `label` | what a screen reader calls the tab list | Tabs |
| `selected` | the index picked at the start | 0 |

- **It only draws the tabs.** Show and hide your panels on `change`.
- **Keyboard:** the arrow keys move and wrap round, Home and End go to the ends.

## Limits

- **No panels and no `aria-controls`,** because the panels are outside its shadow root. Give each panel `role="tabpanel"` and a label yourself.
- **They do not scroll.** Too many tabs for the width will overflow.
