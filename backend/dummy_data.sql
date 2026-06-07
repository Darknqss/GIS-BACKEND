-- Script untuk memasukkan dummy data ke database Supabase
-- Menghapus data lama terlebih dahulu agar tidak terjadi duplikasi
DELETE FROM object_photos;
DELETE FROM objects;
DELETE FROM object_types;
DELETE FROM object_type_categories;
DELETE FROM users WHERE email IN ('admin.gis@example.com', 'user.gis@example.com');

-- Menggunakan blok DO (PL/pgSQL) agar kita bisa membuat UUID acak dan menyimpannya ke variabel
-- untuk menjaga relasi Foreign Key antar tabel.
DO $$
DECLARE
    -- Menghasilkan UUID acak untuk Users
    admin_id UUID := gen_random_uuid();
    user_id UUID := gen_random_uuid();
    
    -- Menghasilkan UUID acak untuk Categories
    cat_kecantikan UUID := gen_random_uuid();
    
    -- Menghasilkan UUID acak untuk Types
    type_klinik UUID := gen_random_uuid();
    type_salon UUID := gen_random_uuid();
    type_spa UUID := gen_random_uuid();
    type_nail_art UUID := gen_random_uuid();

    -- Menghasilkan UUID acak untuk Objects (Lokasi/Tempat)
    obj_erha UUID := gen_random_uuid();
    obj_natasha UUID := gen_random_uuid();
    obj_irwan UUID := gen_random_uuid();
    obj_martha UUID := gen_random_uuid();
BEGIN
    -----------------------------------------------------
    -- 1. Insert Users
    -----------------------------------------------------
    -- Catatan: Password diset string dummy, idealnya berupa hash bcrypt.
    INSERT INTO users (id, name, email, password, role) VALUES 
    (admin_id, 'Admin GIS', 'admin.gis@example.com', '$2b$10$Ut4FGSKniy76kEF2lB38BeEvBD2g8f0gd.bV67WEuSs5xDgX8mqBi', 'admin'),
    (user_id, 'User Biasa', 'user.gis@example.com', '$2b$10$Ut4FGSKniy76kEF2lB38BeEvBD2g8f0gd.bV67WEuSs5xDgX8mqBi', 'user');

    -----------------------------------------------------
    -- 2. Insert Object Type Categories
    -----------------------------------------------------
    -- Kategori Master: Hanya ada satu yaitu 'Kecantikan'
    INSERT INTO object_type_categories (id, name) VALUES 
    (cat_kecantikan, 'Kecantikan');

    -----------------------------------------------------
    -- 3. Insert Object Types
    -----------------------------------------------------
    -- Tipe (Sub-kategori) berada di bawah kategori 'Kecantikan'
    INSERT INTO object_types (id, category_id, name, icon) VALUES 
    (type_klinik, cat_kecantikan, 'Klinik Kecantikan', 'fa-user-md'),
    (type_salon, cat_kecantikan, 'Salon', 'fa-cut'),
    (type_spa, cat_kecantikan, 'Spa', 'fa-leaf'),
    (type_nail_art, cat_kecantikan, 'Nail Art', 'fa-paint-brush');

    -----------------------------------------------------
    -- 4. Insert Objects (Tempat Beauty)
    -----------------------------------------------------
    INSERT INTO objects (
        id, name, type_id, address, latitude, longitude, 
        description, opening_hours, price_range, service_signature, 
        phone, instagram, facilities, status, created_by, approved_by, approved_at
    ) VALUES 
    (
        obj_erha, 'Erha Clinic Sudirman', type_klinik, 'Jl. Jend. Sudirman No.10, Jakarta Pusat', 
        -6.202394, 106.822256, 
        'Klinik spesialis kulit dan rambut dengan dokter profesional.', 
        '09:00 - 21:00', 'Rp 500.000 - Rp 2.500.000', 'Laser Rejuvenation', 
        '021-1234567', '@erha.dermatology', 'WiFi, AC, Parkir Luas, Ruang Tunggu Nyaman', 
        'approved', admin_id, admin_id, now()
    ),
    (
        obj_natasha, 'Natasha Skin Clinic Center', type_klinik, 'Jl. Kelapa Gading Boulevard, Jakarta Utara', 
        -6.155877, 106.899732, 
        'Perawatan kulit berbasis botani dengan teknologi modern.', 
        '10:00 - 20:00', 'Rp 300.000 - Rp 1.500.000', 'Natasha Botanical Peeling', 
        '021-9876543', '@natashaskincare', 'WiFi, AC, Free Consultation', 
        'approved', admin_id, admin_id, now()
    ),
    (
        obj_irwan, 'Irwan Team Hairdesign', type_salon, 'Grand Indonesia Mall, Jakarta Pusat', 
        -6.195022, 106.820253, 
        'Salon rambut premium di pusat perbelanjaan bergengsi.', 
        '10:00 - 22:00', 'Rp 200.000 - Rp 1.500.000', 'Kerastase Hair Spa & Coloring', 
        '021-5555555', '@irwanteamhairdesign', 'WiFi, AC, VIP Room, Free Drink', 
        'approved', user_id, admin_id, now()
    ),
    (
        obj_martha, 'Martha Tilaar Salon Day Spa', type_spa, 'Jl. Wahid Hasyim, Jakarta Pusat', 
        -6.187313, 106.823908, 
        'Relaksasi tradisional Indonesia dengan nuansa modern dan elegan.', 
        '09:00 - 20:00', 'Rp 400.000 - Rp 2.000.000', 'Javanese Lulur & Balinese Massage', 
        '021-8888888', '@marthatilaarspa', 'Private Room, Shower, AC, Welcome Drink', 
        'pending', user_id, NULL, NULL
    );

    -----------------------------------------------------
    -- 5. Insert Object Photos
    -----------------------------------------------------
    INSERT INTO object_photos (id, object_id, uploaded_by, photo_url, caption, is_primary) VALUES 
    (gen_random_uuid(), obj_erha, admin_id, 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800', 'Tampak Depan Erha Clinic', true),
    (gen_random_uuid(), obj_erha, admin_id, 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800', 'Ruang Tunggu dan Konsultasi', false),
    
    (gen_random_uuid(), obj_natasha, admin_id, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800', 'Gedung Natasha Skin Clinic', true),
    
    (gen_random_uuid(), obj_irwan, user_id, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800', 'Suasana Salon Irwan Team', true),
    
    (gen_random_uuid(), obj_martha, user_id, 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800', 'Ruang Spa Martha Tilaar', true);

END $$;
