# Shoppy backend

Install dependencies with `npm install` and start the API with `npm start`.
The server uses port 5000 unless `PORT` is set.

## Contact messages

- `POST /api/contact/send` accepts `name`, `email`, `subject`, and `message`.
- `GET /api/contact/get-all` returns messages for an authenticated admin.

## Order history

- `GET /api/order-history/my-orders` returns the signed-in user's orders.

## Homepage sliders

- `GET /api/slider/active` returns active banners for the public website.
- Admin routes require the admin authorization token:
  - `GET /api/slider/get-all`
  - `POST /api/slider/add` (multipart form with an `image`)
  - `PUT /api/slider/update/:id` (multipart form; image is optional)
  - `DELETE /api/slider/delete/:id`
- Slider fields: `title`, `subtitle`, `description`, `buttonText`, `buttonLink`, `order`, and `isActive`.

Set the database URL and JWT secret in the backend environment before starting.
