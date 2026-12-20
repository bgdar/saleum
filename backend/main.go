package main

import (
	"context"
	"fmt"
	"log"
	"saleum/api"
	"saleum/constan"
	"saleum/db"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {

	ctx := context.Background()
	// ------------ ENv Setup -----------
	if err := godotenv.Load(); err != nil {
		fmt.Println("Error loading .env file")
	}
	// ------------ ENv Setup -----------

	// ------------- Databse Setup ---------------
	db.InitDatabase(ctx)
	// ------------- Databse Setup ---------------

	gonic := gin.Default()
	// gonic.LoadHTMLGlob("templates/*") // gak pakek , langsung ke frontEnd

	// Enable CORS for SolidJS dev server
	gonic.Use(cors.New(cors.Config{
		AllowOrigins:     constan.FrontEndUrl,
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	gonic.GET("/", func(c *gin.Context) {
		c.String(200, "Saleum")
	})

	apiGroub := gonic.Group("api")

	userGroub := apiGroub.Group("user")
	api.GroubRouterUser(userGroub)

	if err := gonic.Run(":8080"); err != nil {
		log.Println(err)
	}

}
