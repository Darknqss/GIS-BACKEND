# Beauty GIS API Contract

## Base URL
`http://localhost:3000/api`

## Standard Response Format
**Success:**
```json
{
  "success": true,
  "message": "Pesan sukses",
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Pesan error",
  "error": "Detail error opsional"
}
```

---

## Auth

### Register
- **URL**: `/auth/register`
- **Method**: `POST`
- **Auth**: None
- **Body**:
  ```json
  {
    "name": "User Demo",
    "email": "user@mail.com",
    "password": "password123"
  }
  ```

### Login
- **URL**: `/auth/login`
- **Method**: `POST`
- **Auth**: None
- **Body**:
  ```json
  {
    "email": "user@mail.com",
    "password": "password123"
  }
  ```

### Get Current User
- **URL**: `/auth/me`
- **Method**: `GET`
- **Auth**: Required (User/Admin)

---

## Category

### Get Categories
- **URL**: `/categories`
- **Method**: `GET`
- **Auth**: None

### Create Category
- **URL**: `/categories`
- **Method**: `POST`
- **Auth**: Required (Admin)
- **Body**:
  ```json
  {
    "name": "Kecantikan"
  }
  ```

### Update Category
- **URL**: `/categories/:id`
- **Method**: `PUT`
- **Auth**: Required (Admin)
- **Body**:
  ```json
  {
    "name": "Kecantikan Baru"
  }
  ```

### Delete Category
- **URL**: `/categories/:id`
- **Method**: `DELETE`
- **Auth**: Required (Admin)

---

## Type

### Get Types
- **URL**: `/types`
- **Method**: `GET`
- **Auth**: None

### Get Type By ID
- **URL**: `/types/:id`
- **Method**: `GET`
- **Auth**: None

### Create Type
- **URL**: `/types`
- **Method**: `POST`
- **Auth**: Required (Admin)
- **Body**:
  ```json
  {
    "name": "Salon",
    "icon": "salon.png",
    "category_id": "uuid"
  }
  ```

### Update Type
- **URL**: `/types/:id`
- **Method**: `PUT`
- **Auth**: Required (Admin)

### Delete Type
- **URL**: `/types/:id`
- **Method**: `DELETE`
- **Auth**: Required (Admin)

---

## Object

### Get Objects
- **URL**: `/objects`
- **Method**: `GET`
- **Auth**: Optional (Admin sees all filtered by status, User/Guest sees only approved)
- **Query Params**:
  - `q`: Search name/address
  - `type_id`: Filter by type UUID
  - `price_range`: Filter by price range string
  - `status`: (Admin only) pending/approved/rejected
  - `limit`: Pagination limit
  - `page`: Pagination page

### Get Object By ID
- **URL**: `/objects/:id`
- **Method**: `GET`
- **Auth**: Optional (Owner/Admin can see if not approved, otherwise only approved)

### Get My Objects
- **URL**: `/objects/my/list`
- **Method**: `GET`
- **Auth**: Required (User/Admin)

### Get Admin Objects
- **URL**: `/objects/admin/objects`
- **Method**: `GET`
- **Auth**: Required (Admin)

### Create Object
- **URL**: `/objects`
- **Method**: `POST`
- **Auth**: Required (User/Admin)
- **Body**:
  ```json
  {
    "name": "Cantika Beauty Salon",
    "type_id": "uuid-type",
    "address": "Jl. Contoh No. 10",
    "latitude": -8.650000,
    "longitude": 115.216667,
    "description": "Salon kecantikan",
    "opening_hours": "09.00 - 21.00",
    "price_range": "Rp50.000 - Rp300.000",
    "service_signature": "Haircut",
    "phone": "081234567890",
    "instagram": "@cantikabeauty",
    "facilities": "AC, WiFi"
  }
  ```

### Update Object
- **URL**: `/objects/:id`
- **Method**: `PUT`
- **Auth**: Required (Owner if pending / Admin)
- **Body**: (Same as create, optional fields)

### Delete Object
- **URL**: `/objects/:id`
- **Method**: `DELETE`
- **Auth**: Required (Admin)

### Approve Object
- **URL**: `/objects/:id/approve`
- **Method**: `PATCH`
- **Auth**: Required (Admin)

### Reject Object
- **URL**: `/objects/:id/reject`
- **Method**: `PATCH`
- **Auth**: Required (Admin)

---

## Photo

### Get Photos by Object
- **URL**: `/objects/:objectId/photos`
- **Method**: `GET`
- **Auth**: None

### Add Photo to Object
- **URL**: `/objects/:objectId/photos`
- **Method**: `POST`
- **Auth**: Required (Owner/Admin)
- **Body**:
  ```json
  {
    "photo_url": "https://example.com/photo.jpg",
    "caption": "Tampak depan",
    "is_primary": true
  }
  ```

### Delete Photo
- **URL**: `/photos/:id`
- **Method**: `DELETE`
- **Auth**: Required (Owner/Admin)
