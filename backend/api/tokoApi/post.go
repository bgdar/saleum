package tokoapi

import (
	"errors"
	"net/http"
	"saleum/repository"
	"saleum/types/dbtype"
	"strings"
	"time"
	"uuid"

	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/gin-gonic/gin"
)

// POST /api/toko
func CreateTokoHandler(c *gin.Context) {
	var req dbtype.CreateTokoRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Input tidak valid: " + err.Error()})
		return
	}

	isOpen := true
	if req.IsOpen != nil {
		isOpen = *req.IsOpen
	}

	newToko := dbtype.Toko{
		ID:         uuid.New().String(),
		SaudagarID: strings.TrimSpace(req.SaudagarID),
		NamaToko:   strings.TrimSpace(req.NamaToko),
		Deskripsi:  strings.TrimSpace(req.Deskripsi),
		Alamat:     strings.TrimSpace(req.Alamat),
		Kota:       strings.TrimSpace(req.Kota),
		Lokasi:     strings.TrimSpace(req.Lokasi),
		NoTelepon:  strings.TrimSpace(req.NoTelepon),
		IsOpen:     isOpen,
		CreatedAt:  time.Now().UTC().Format(time.RFC3339),
	}

	if err := repository.CreateToko(c.Request.Context(), newToko); err != nil {
		var condErr *types.ConditionalCheckFailedException
		if errors.As(err, &condErr) {
			c.JSON(http.StatusConflict, gin.H{"error": "ID toko sudah digunakan"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat toko"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Toko berhasil dibuat",
		"toko":    newToko,
	})
}

