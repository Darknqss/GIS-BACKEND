const fs = require('fs');
const path = require('path');

const collection = {
  info: {
    name: "Beauty GIS API",
    schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  variable: [
    {
      key: "base_url",
      value: "http://localhost:3000",
      type: "string"
    }
  ],
  item: [
    {
      name: "Auth",
      item: [
        {
          name: "Register",
          request: {
            method: "POST",
            url: "{{base_url}}/api/auth/register",
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Test Admin",
                email: "admin@example.com",
                password: "password123"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Login",
          event: [
            {
              listen: "test",
              script: {
                exec: [
                  "var data = pm.response.json();",
                  "if(data && data.data && data.data.token) {",
                  "    pm.environment.set(\"token\", data.data.token);",
                  "}"
                ],
                type: "text/javascript"
              }
            }
          ],
          request: {
            method: "POST",
            url: "{{base_url}}/api/auth/login",
            body: {
              mode: "raw",
              raw: JSON.stringify({
                email: "admin@example.com",
                password: "password123"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Get Me",
          request: {
            method: "GET",
            url: "{{base_url}}/api/auth/me",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        }
      ]
    },
    {
      name: "Categories",
      item: [
        {
          name: "Get All Categories",
          request: {
            method: "GET",
            url: "{{base_url}}/api/categories"
          }
        },
        {
          name: "Create Category",
          event: [
            {
              listen: "test",
              script: {
                exec: [
                  "var data = pm.response.json();",
                  "if(data && data.data && data.data.id) {",
                  "    pm.environment.set(\"category_id\", data.data.id);",
                  "}"
                ],
                type: "text/javascript"
              }
            }
          ],
          request: {
            method: "POST",
            url: "{{base_url}}/api/categories",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Klinik Kecantikan"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Update Category",
          request: {
            method: "PUT",
            url: "{{base_url}}/api/categories/{{category_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Klinik Estetika"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Delete Category",
          request: {
            method: "DELETE",
            url: "{{base_url}}/api/categories/{{category_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        }
      ]
    },
    {
      name: "Types",
      item: [
        {
          name: "Get All Types",
          request: {
            method: "GET",
            url: "{{base_url}}/api/types"
          }
        },
        {
          name: "Get Type By ID",
          request: {
            method: "GET",
            url: "{{base_url}}/api/types/{{type_id}}"
          }
        },
        {
          name: "Create Type",
          event: [
            {
              listen: "test",
              script: {
                exec: [
                  "var data = pm.response.json();",
                  "if(data && data.data && data.data.id) {",
                  "    pm.environment.set(\"type_id\", data.data.id);",
                  "}"
                ],
                type: "text/javascript"
              }
            }
          ],
          request: {
            method: "POST",
            url: "{{base_url}}/api/types",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Skincare Specialist",
                icon: "fa-star",
                category_id: "{{category_id}}"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Update Type",
          request: {
            method: "PUT",
            url: "{{base_url}}/api/types/{{type_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Skincare & Body Specialist",
                icon: "fa-heart",
                category_id: "{{category_id}}"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Delete Type",
          request: {
            method: "DELETE",
            url: "{{base_url}}/api/types/{{type_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        }
      ]
    },
    {
      name: "Objects",
      item: [
        {
          name: "Get All Objects (Public)",
          request: {
            method: "GET",
            url: {
              raw: "{{base_url}}/api/objects?limit=10&page=1",
              host: [ "{{base_url}}" ],
              path: [ "api", "objects" ],
              query: [
                { key: "limit", value: "10" },
                { key: "page", value: "1" }
              ]
            }
          }
        },
        {
          name: "Get My Objects",
          request: {
            method: "GET",
            url: "{{base_url}}/api/objects/my/list",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        },
        {
          name: "Get Admin Objects",
          request: {
            method: "GET",
            url: "{{base_url}}/api/objects/admin/objects",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        },
        {
          name: "Get Object By ID",
          request: {
            method: "GET",
            url: "{{base_url}}/api/objects/{{object_id}}"
          }
        },
        {
          name: "Create Object",
          event: [
            {
              listen: "test",
              script: {
                exec: [
                  "var data = pm.response.json();",
                  "if(data && data.data && data.data.id) {",
                  "    pm.environment.set(\"object_id\", data.data.id);",
                  "}"
                ],
                type: "text/javascript"
              }
            }
          ],
          request: {
            method: "POST",
            url: "{{base_url}}/api/objects",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Erha Clinic",
                type_id: "{{type_id}}",
                address: "Jl. Sudirman No.1, Jakarta",
                latitude: -6.200000,
                longitude: 106.816666,
                description: "Premium beauty clinic in the heart of Jakarta.",
                opening_hours: "09:00-21:00",
                price_range: "Rp 500.000 - Rp 2.000.000",
                service_signature: "Laser Treatment",
                phone: "08123456789",
                instagram: "@erhaclinic_id",
                facilities: "WiFi, Parking, AC, Consultation Room"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Update Object",
          request: {
            method: "PUT",
            url: "{{base_url}}/api/objects/{{object_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                name: "Erha Clinic Premium",
                description: "Updated description for premium beauty clinic.",
                price_range: "Rp 600.000 - Rp 3.000.000"
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Approve Object (Admin)",
          request: {
            method: "PATCH",
            url: "{{base_url}}/api/objects/{{object_id}}/approve",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        },
        {
          name: "Reject Object (Admin)",
          request: {
            method: "PATCH",
            url: "{{base_url}}/api/objects/{{object_id}}/reject",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        },
        {
          name: "Delete Object (Admin)",
          request: {
            method: "DELETE",
            url: "{{base_url}}/api/objects/{{object_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        }
      ]
    },
    {
      name: "Photos",
      item: [
        {
          name: "Add Photo to Object",
          event: [
            {
              listen: "test",
              script: {
                exec: [
                  "var data = pm.response.json();",
                  "if(data && data.data && data.data.id) {",
                  "    pm.environment.set(\"photo_id\", data.data.id);",
                  "}"
                ],
                type: "text/javascript"
              }
            }
          ],
          request: {
            method: "POST",
            url: "{{base_url}}/api/objects/{{object_id}}/photos",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ],
            body: {
              mode: "raw",
              raw: JSON.stringify({
                photo_url: "https://example.com/clinic.jpg",
                caption: "Front View of Clinic",
                is_primary: true
              }, null, 2),
              options: { raw: { language: "json" } }
            }
          }
        },
        {
          name: "Get Object Photos",
          request: {
            method: "GET",
            url: "{{base_url}}/api/objects/{{object_id}}/photos"
          }
        },
        {
          name: "Delete Photo",
          request: {
            method: "DELETE",
            url: "{{base_url}}/api/photos/{{photo_id}}",
            header: [ { key: "Authorization", value: "Bearer {{token}}" } ]
          }
        }
      ]
    }
  ]
};

const dir = path.join(__dirname, 'postman');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}
fs.writeFileSync(path.join(dir, 'Beauty_GIS_Collection.postman_collection.json'), JSON.stringify(collection, null, 2));
console.log('Collection created successfully.');
