package auth

// Request DTO (Data Transfer Object) agar Password bisa diterima dari JSON
// (Karena dbtype.User memakai tag `json:"-"`, password akan diabaikan jika langsung bind ke dbtype.User)
type AuthRequest struct {
	Username string `json:"username" binding:"required,min=3"`
	Password string `json:"password" binding:"required,min=6"`
}
