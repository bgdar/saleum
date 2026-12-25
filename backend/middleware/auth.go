package middleware

import (
	"net/http"
	middlewaretype "saleum/types/middlewareType"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UserAuth() gin.HandlerFunc {

	return func(ctx *gin.Context) {

		tokenString := ctx.GetHeader("Authorization")

		// Jika header kosong, kirim error
		if tokenString == "" {
			ctx.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "missing token"})
			return
		}

		// Jika header menggunakan format "Bearer <token>", hapus kata "Bearer "
		if len(tokenString) > 7 && tokenString[:7] == "Bearer " {
			tokenString = tokenString[7:] // ambil bagian setelah "Bearer "
		}
		claims := &middlewaretype.JwtAuthClaims{}

		// Parse dan verifikasi token menggunakan secret key
		token, err := jwt.ParseWithClaims(tokenString, claims, func(token *jwt.Token) (interface{}, error) {
			return middlewaretype.JwtSalaumKey, nil
		})

		// Jika parsing gagal atau token tidak valid
		if err != nil || !token.Valid {
			ctx.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "invalid or expired token"})
			return
			// return ctx.Redirect("/") // di hndle di sisi client
		}

		ctx.Set("username", claims.Username)

		ctx.Next()
	}

}
