# Input OTP

Form-associated grouped one-time passcode input with paste support, spring slot pop, and completion glint.

## Run it

```sh
python3 -m http.server 8000
# open http://localhost:8000/input-otp/
```

## Use it

```html
<script src="input-otp.js"></script>
<kinetix-input-otp name="otp" length="6" groups="3,3" label="Verification code"></kinetix-input-otp>
```

| attribute | what it sets | default |
|---|---|---|
| `length` | total character slots (`1` to `12`) | `6` |
| `groups` | comma-separated group sizes (e.g. `3,3` or `2,2,2`) | `3,3` for 6 |
| `value` | current code string | `""` |
| `pattern` | `digits`, `alphanumeric`, or custom regex | `digits` |
| `mask` | masks entered characters with bullets | off |
| `invalid` | applies error border styling | off |
| `disabled` | disables input | off |
| `label` | accessible input label | `One-time code` |

- **Properties:** `el.length`, `el.value`, `el.disabled`, `el.invalid`, `el.mask`.
- **Events:** `input`, `change`, `kinetix:complete` (`detail: { value }`).
- **Styling:** `::part(container)`, `::part(input)`, `::part(group)`, `::part(slot)`.
