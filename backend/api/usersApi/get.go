package usersapi

import (
	"net/http"
	"saleum/repository"
	"strings"

	"github.com/gin-gonic/gin"
)

// GET /api/users/:id
func GetUserByID(c *gin.Context) {
	id := strings.TrimSpace(c.Param("id"))
	if id == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID user wajib diisi"})
		return
	}

	user, err := repository.GetUserByID(c.Request.Context(), id)
	if err != nil {
		if strings.Contains(err.Error(), "tidak ditemukan") {
			c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil data user"})
		return
	}

	// Password otomatis tidak ikut terkirim karena tag `json:"-"` pada dbtype.User
	c.JSON(http.StatusOK, gin.H{
		"user": user,
	})
}

// GET /api/users/username?username=budi
func GetUserByUsername(c *gin.Context) {
	username := strings.TrimSpace(c.Query("username"))
	if username == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Query username wajib diisi"})
		return
	}

	user, err := repository.FindUserByUsername(c.Request.Context(), username)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mencari data user"})
		return
	}
	if user == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "User tidak ditemukan"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"user": user,
	})
}
