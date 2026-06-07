# Beauty GIS Backend

This is the backend service for the Beauty GIS application. It provides an API for managing geographical information related to the beauty sector.

## Technology Stack
- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web application framework for building the API.
- **Supabase**: Open source Firebase alternative used for database and authentication.
- **Other libraries**: `bcrypt`, `cors`, `dotenv`, `jsonwebtoken`.

## Prerequisites
- Node.js installed on your machine.
- Supabase account and project setup.

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Darknqss/GIS-BACKEND.git
   cd GIS-BACKEND
   ```

2. **Install dependencies:**
   Make sure you are in the directory containing `package.json` (either root or `backend` folder) and run:
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file and set up your necessary environment variables, particularly your Supabase credentials:
   ```env
   SUPABASE_URL=your_supabase_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   PORT=your_port_number
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Start the production server:**
   ```bash
   npm start
   ```

## Project Structure
The source code is mainly located inside the `backend/src` directory.

## License
MIT
