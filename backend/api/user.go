package api

import (
	"errors"
	"log"
	"net/http"
	"saleum/db"
	"saleum/repository"
	"saleum/types/auth"
	"saleum/types/dbtype"
	"uuid"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

func loginStore(c *gin.Context) {

	log.Println("request : ", c.Request.Body)

	var req auth.AuthRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Username dan password wajib diisi"})
		return
	}

	ctx := c.Request.Context()

	user, err := repository.FindUserByUsername(ctx, req.Username)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Terjadi kesalahan pada server"})
		return
	}
	if user == nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Username atau password salah"})
		return
	}

	// Verifikasi kecocokan password hash
	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(req.Password)); err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Username atau password salah"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Login berhasil",
		"data":    user,
	})
}

func registerStore(c *gin.Context) {
	var req auth.AuthRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Input tidak valid: " + err.Error()})
		return
	}

	ctx := c.Request.Context()

	existing, _ := repository.FindUserByUsername(ctx, req.Username)
	if existing != nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Username sudah terdaftar"})
		return
	}

	// Hash password sebelum disimpan ke DynamoDB
	hashedPwd, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memproses password"})
		return
	}

	newUser := dbtype.User{
		ID:       uuid.New().String(),
		Username: req.Username,
		Password: string(hashedPwd),
	}

	av, err := attributevalue.MarshalMap(newUser)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal marshal data user"})
		return
	}

	_, err = db.DynamoClient.PutItem(ctx, &dynamodb.PutItemInput{
		TableName:           aws.String(dbtype.TableUser),
		Item:                av,
		ConditionExpression: aws.String("attribute_not_exists(id)"),
	})
	if err != nil {
		var condErr *types.ConditionalCheckFailedException
		if errors.As(err, &condErr) {
			c.JSON(http.StatusConflict, gin.H{"error": "ID user sudah ada"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan user ke database"})
		return
	}

	// Field Password otomatis tidak ikut terkirim berkat tag `json:"-"` pada dbtype.User
	c.JSON(http.StatusCreated, gin.H{
		"message": "Registrasi berhasil",
		"data":    newUser,
	})
}

func GroubRouterUser(route *gin.RouterGroup) {
	route.POST("login", loginStore)
	route.POST("register", registerStore)

}
