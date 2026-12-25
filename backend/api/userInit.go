package api

import (
	usersapi "saleum/api/usersApi"

	"github.com/gin-gonic/gin"
)

func GroubRouterUser(route *gin.RouterGroup) {

	// ----------Get
	route.GET("/:id", usersapi.GetUserByID)
	route.GET("/username", usersapi.GetUserByUsername)
	// --------- Posth
	route.POST("login", usersapi.LoginStore)
	route.POST("register", usersapi.RegisterStore)

}
