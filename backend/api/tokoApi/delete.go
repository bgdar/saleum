package tokoapi

import (
	"errors"
	"net/http"
	"saleum/repository"
	"strings"

	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/gin-gonic/gin"
)

// DELETE /api/toko/:id
func DeleteTokoByIDHandler(c *gin.Context) {
	id := strings.TrimSpace(c.Param("id"))
	if id == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID toko wajib diisi"})
		return
	}

	if err := repository.DeleteTokoByID(c.Request.Context(), id); err != nil {
		var condErr *types.ConditionalCheckFailedException
		if errors.As(err, &condErr) {
			c.JSON(http.StatusNotFound, gin.H{"error": "Toko tidak ditemukan"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghapus toko"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Toko berhasil dihapus",
	})
}
