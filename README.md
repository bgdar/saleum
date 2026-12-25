<h1 align="center"> Saleum </h1>

### Target

- pelaku usaha bisa mendaftarkan usaha ke aplikasi ini dan bisa yang bisa mengelola
- userbiasa yang masuk bisa mencari dan menyimapn daftar toko/pelaku usaha utama di halaman depan
- halaman `admin`

### Tech

#### BackEnd

- `gin` : framework for building web
  - Sudha include dengan **ORM** bawaan supabase
- `godotenv` : untuk mengload env
- `cors` (github.com/gin-contrib/cors) : untuk mengatur cors origin , hak akses halaman di model dev
- `aws dynamo db` : database di aws free plant ( 24 Gb ), bentuk No Sql
- `jwt` ( v5 ) : untuk authentikasi Login sesi
- `bcrypt` : hashing algoritma untu engkripsi _**password**_

- `websocket` ( comming soon ) :

#### FrontEnd

- `bun` : package manager di sini
- `Solid.js` : framework FrontEnd for web views
- `Typescript` : current language
- `solid-icons` : Icon app
- `tailwindcss` : FrontEnd web for css

### Task

Sama seperti Make file , tapi di buat dengan golang dan lebih moderen

> file configure : `Taskfile.yml`

```bash
# jalaakn migrated di database
task migrated


```

### Building akhir with Docker

> Gabungkan menjadi 1 , compile FrontEnd -> gabungkan ke router gin -> gabungkan ke Docker image
