# EDUVISTA PHP + MySQL contact backend

This backend stores parent/guardian and teacher messages in a private MySQL inbox. It does not ask children for a name, phone number, home address, or account.

## Files

- `public/api/contact.php` receives a contact message from the EDUVISTA site.
- `public/api/inbox.php` returns recent messages or marks a message as read. It requires the inbox password.
- `public/inbox/index.html` is the private inbox page. It is not linked from the public site.
- `sql/schema.sql` creates the messages table.
- `private/config.example.php` shows the settings needed on the PHP host.

## Hosting layout

Use a PHP 8.2+ host with HTTPS, MySQL, and PHP's PDO MySQL extension. Set the web document root to `backend/public`. Keep `backend/private/config.php` outside the web document root. If the host uses `public_html`, upload the contents of `backend/public` into `public_html` and put the `private` directory beside `public_html`, not inside it.

1. Create a MySQL database and a database user with access only to that database.
2. Import `sql/schema.sql` into that database.
3. Copy `private/config.example.php` to `private/config.php` on the host. Add the database values, the exact site origin (`https://eduvista-pk.vercel.app`), and a long, unique inbox password. Do not put the real file or password in GitHub or in a public message.
4. Upload the `public` folder as the PHP site's document root and confirm HTTPS is enabled.
5. The inbox URL will be `https://YOUR-PHP-HOST/inbox/`. Keep it private and use the configured inbox password.
6. After the PHP host URL is known, connect the EDUVISTA Contact page to `https://YOUR-PHP-HOST/api/contact.php`.

## Message fields and privacy

Only the sender's role (parent/guardian or teacher), optional reply email, message, read state, and submission time are stored. No student name, phone number, address, or IP address is stored. The optional email is only for replying. Keep the inbox password private and delete messages when they are no longer needed.

The PHP API is separate from the static Vercel site. The public site can stay on Vercel; this PHP code must be uploaded to a PHP host. Database credentials and the inbox password are required before the form can save live messages.
