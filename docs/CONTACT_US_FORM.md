# Contact Us Form API

Public endpoint that accepts a "Contact Us" submission from the marketing
website and emails it to the configured recipient. No authentication is
required and the endpoint is not tenant-scoped, so it must be called on a
central domain (e.g. `https://wemawareapi.com`).

---

## Endpoint

| | |
| --- | --- |
| **Method** | `POST` |
| **URL** | `/api/contact` |
| **Auth** | None (public) |
| **Rate limit** | 5 requests per minute, per IP |

### Required headers

```
Content-Type: application/json
Accept: application/json
```

`Accept: application/json` is important — it guarantees validation errors are
returned as JSON (status `422`) instead of a redirect.

---

## Request body

| Field | Type | Required | Rules |
| --- | --- | --- | --- |
| `name` | string | Yes | 2–255 characters |
| `email` | string | Yes | Valid email, max 255 characters |
| `phone` | string | No | Max 30 characters |
| `company_name` | string | No | Max 255 characters |
| `message` | string | Yes | 10–5000 characters |
| `website` | string | No | **Honeypot** — must be omitted or empty. Leave this hidden field out of real submissions. |

### Honeypot (spam protection)

The backend rejects any request where the `website` field is present and
non-empty. To leverage this, add a visually hidden `website` input to the form
that real users never fill in. Bots that auto-fill every field will populate it
and be rejected with a validation error.

### Example request

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+263 77 123 4567",
  "company_name": "Acme Ltd",
  "message": "Hi, I'd like to learn more about your lending platform."
}
```

---

## Responses

### 200 OK — sent successfully

```json
{
  "message": "Your message has been sent successfully."
}
```

### 422 Unprocessable Entity — validation failed

Standard Laravel validation error shape. `errors` contains one array of
messages per invalid field.

```json
{
  "message": "Please provide a valid email address. (and 1 more error)",
  "errors": {
    "email": ["Please provide a valid email address."],
    "message": ["Your message must be at least 10 characters."]
  }
}
```

### 429 Too Many Requests — rate limited

Returned when more than 5 requests are made within one minute from the same IP.
A `Retry-After` header indicates how many seconds to wait.

```json
{
  "message": "Too Many Attempts."
}
```

### 500 Internal Server Error — delivery failure

Returned if the mail server rejects or fails to send the message. The submission
is logged server-side for investigation.

```json
{
  "message": "We couldn't send your message. Please try again later."
}
```

---

## Frontend example (fetch)

```js
async function submitContactForm(form) {
  const response = await fetch("https://wemawareapi.com/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      name: form.name,
      email: form.email,
      phone: form.phone,          // optional
      company_name: form.company, // optional
      message: form.message,
      // `website` is the honeypot — do NOT send it for real users.
    }),
  });

  const data = await response.json();

  if (response.ok) {
    // 200: show success message (data.message)
    return { success: true, message: data.message };
  }

  if (response.status === 422) {
    // Validation errors: data.errors is keyed by field name
    return { success: false, errors: data.errors };
  }

  if (response.status === 429) {
    // Rate limited — ask the user to try again shortly
    return { success: false, message: "Please wait a moment and try again." };
  }

  // 500 or other server error
  return { success: false, message: data.message ?? "Something went wrong." };
}
```

---

## Backend configuration

The recipient address is configured via environment variables (read through
`config/contact.php`). Add these to `.env`:

```
CONTACT_MAIL_TO="support@yourdomain.com"
CONTACT_MAIL_TO_NAME="Wemaware Support"
```

If left blank, submissions fall back to `MAIL_FROM_ADDRESS` / `APP_NAME`.

> Note: emails are sent **from** the app's configured `MAIL_FROM_ADDRESS`
> (to satisfy SPF/DKIM), with **Reply-To** set to the submitter's email — so
> staff can reply directly to the person who filled out the form.

After changing environment variables in production, run
`php artisan config:cache` to refresh cached config.
