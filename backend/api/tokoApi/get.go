package tokoapi

import (
	"net/http"
	"saleum/repository"
	"strings"

	"github.com/gin-gonic/gin"
)

func RegisterTokoGetRoutes(r *gin.Engine) {
	toko := r.Group("/api/toko")
	{
		// Jika digabung dengan route lain di group yang sama, daftarkan path statis/prefix jelas seperti /saudagar/:saudagar_id sebelum /:id
		toko.GET("", GetTokoListHandler)
		toko.GET("/saudagar/:saudagar_id", GetTokoBySaudagarHandler)
		toko.GET("/:id", GetTokoByIDHandler)
	}
}

// GET /api/toko atau GET /api/toko?saudagar_id=...&is_open=true
func GetTokoListHandler(c *gin.Context) {
	ctx := c.Request.Context()
	saudagarID := strings.TrimSpace(c.Query("saudagar_id"))

	if saudagarID != "" {
		daftarToko, err := repository.GetTokoBySaudagarID(ctx, saudagarID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": "Gagal mengambil daftar toko berdasarkan saudagar_id",
			})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"data":  daftarToko,
			"total": len(daftarToko),
		})
		return
	}

	daftarToko, err := repository.GetAllToko(ctx)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil seluruh data toko",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"data":  daftarToko,
		"total": len(daftarToko),
	})
}

// GET /api/toko/:id
func GetTokoByIDHandler(c *gin.Context) {
	id := strings.TrimSpace(c.Param("id"))
	if id == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Parameter id toko wajib diisi",
		})
		return
	}

	toko, err := repository.GetTokoByID(c.Request.Context(), id)
	if err != nil {
		if strings.Contains(err.Error(), "tidak ditemukan") {
			c.JSON(http.StatusNotFound, gin.H{
				"error": err.Error(),
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil detail toko",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"data": toko,
	})
}

// GET /api/toko/saudagar/:saudagar_id
func GetTokoBySaudagarHandler(c *gin.Context) {
	saudagarID := strings.TrimSpace(c.Param("saudagar_id"))
	if saudagarID == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Parameter saudagar_id wajib diisi",
		})
		return
	}

	daftarToko, err := repository.GetTokoBySaudagarID(c.Request.Context(), saudagarID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil toko milik saudagar",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"saudagar_id": saudagarID,
		"data":        daftarToko,
		"total":       len(daftarToko),
	})
}
