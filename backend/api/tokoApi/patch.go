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

// PATCH /api/toko/:id (Update sebagian field saja)
func UpdateTokoHandler(c *gin.Context) {
	id := strings.TrimSpace(c.Param("id"))
	if id == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID toko wajib diisi"})
		return
	}

	var req dbtype.PatchTokoRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Input tidak valid: " + err.Error()})
		return
	}

	updated, err := repository.UpdateTokoFields(c.Request.Context(), id, dbtype.UpdateTokoInput{
		NamaToko:  req.NamaToko,
		Deskripsi: req.Deskripsi,
		Alamat:    req.Alamat,
		Kota:      req.Kota,
		Lokasi:    req.Lokasi,
		NoTelepon: req.NoTelepon,
		IsOpen:    req.IsOpen,
	})
	if err != nil {
		var condErr *types.ConditionalCheckFailedException
		if errors.As(err, &condErr) {
			c.JSON(http.StatusNotFound, gin.H{"error": "Toko tidak ditemukan"})
			return
		}
		if strings.Contains(err.Error(), "tidak ditemukan") {
			c.JSON(http.StatusNotFound, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengupdate toko"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Toko berhasil diupdate",
		"toko":    updated,
	})
}


