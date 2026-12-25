package api

import (
	tokoapi "saleum/api/tokoApi"

	"github.com/gin-gonic/gin"
)


func  GroubRouteToko(route *gin.RouterGroup)  {
	

	// --------- Get 
	route.GET("toko",tokoapi.GetTokoListHandler)
	route.GET("toko/:id",tokoapi.GetTokoByIDHandler)
	route.GET("toko/saudagar/:saudagar_id",tokoapi.GetTokoBySaudagarHandler)

	// --------- Post 

}
