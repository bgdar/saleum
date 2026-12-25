package tokoapi

import (
	"errors"
	"net/http"
	"saleum/repository"
	"saleum/types/dbtype"
	"strings"

	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/gin-gonic/gin"
)

// PUT /api/toko/:id (Edit data toko dengan mempertahankan ID, SaudagarID, dan CreatedAt lama)
func EditTokoHandler(c *gin.Context) {
	id := strings.TrimSpace(c.Param("id"))
	if id == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID toko wajib diisi"})
		return
	}

	var req dbtype. EditTokoRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Input tidak valid: " + err.Error()})
		return
	}

	ctx := c.Request.Context()

	existing, err := repository.GetTokoByID(ctx, id)
	if err != nil {
		if strings.Contains(err.Error(), "tidak ditemukan") {
			c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memeriksa toko"})
		return
	}

	editedToko := dbtype.Toko{
		ID:         existing.ID,
		SaudagarID: existing.SaudagarID,
		NamaToko:   strings.TrimSpace(req.NamaToko),
		Deskripsi:  strings.TrimSpace(req.Deskripsi),
		Alamat:     strings.TrimSpace(req.Alamat),
		Kota:       strings.TrimSpace(req.Kota),
		Lokasi:     strings.TrimSpace(req.Lokasi),
		NoTelepon:  strings.TrimSpace(req.NoTelepon),
		IsOpen:     req.IsOpen,
		CreatedAt:  existing.CreatedAt,
	}

	if err := repository.EditToko(ctx, editedToko); err != nil {
		var condErr *types.ConditionalCheckFailedException
		if errors.As(err, &condErr) {
			c.JSON(http.StatusNotFound, gin.H{"error": "Toko tidak ditemukan"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengedit toko"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Toko berhasil diperbarui",
		"toko":    editedToko,
	})
}



