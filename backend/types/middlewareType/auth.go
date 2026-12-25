package middlewaretype

import "github.com/golang-jwt/jwt/v5"

// Request DTO (Data Transfer Object) agar Password bisa diterima dari JSON
// (Karena dbtype.User memakai tag `json:"-"`, password akan diabaikan jika langsung bind ke dbtype.User)
type AuthRequest struct {
	Username string `json:"username" binding:"required,min=3"`
	Password string `json:"password" binding:"required,min=6"`
}

var JwtSalaumKey = []byte("salum_123_bgdar_punya")

type JwtAuthClaims struct {
	UserID   string `json:"user_id"`
	Username string `json:"username"`
	Role     string `json:"role,omitempty"`
	jwt.RegisteredClaims
}
