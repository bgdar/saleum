package dbtype

// data toko
const TableToko string = "Tokos"

type Toko struct {
	ID string `json:"id" dynamodbav:"id"` // Partition Key (Primary Key)

	SaudagarID string `json:"saudagar_id" dynamodbav:"saudagar_id"` // Pengganti Foreign Key ke User/Saudagar.ID
	NamaToko   string `json:"nama_toko" dynamodbav:"nama_toko"`
	Deskripsi  string `json:"deskripsi" dynamodbav:"deskripsi,omitempty"`
	Alamat     string `json:"alamat" dynamodbav:"alamat,omitempty"`
	Kota       string `json:"kota" dynamodbav:"kota,omitempty"`
	Lokasi     string `json:"lokasi" dynamodbav:"lokasi"`
	NoTelepon  string `json:"no_telepon" dynamodbav:"no_telepon,omitempty"`
	IsOpen     bool   `json:"is_open" dynamodbav:"is_open"`
	CreatedAt  string `json:"created_at" dynamodbav:"created_at"`
}
