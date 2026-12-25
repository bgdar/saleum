package usersapi

import (
	"errors"
	"log"
	"net/http"
	"saleum/db"
	"saleum/repository"
	"saleum/types/dbtype"
	middlewaretype "saleum/types/middlewareType"
	"time"
	"uuid"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

func LoginStore(c *gin.Context) {

	log.Println("Request data : ",c.Request.Body)

	var req middlewaretype.AuthRequest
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

	// Tentukan waktu kedaluwarsa token (1 jam dari sekarang)
	expirationTime := time.Now().Add(1 * time.Hour)

	claims := &middlewaretype.JwtAuthClaims{
		UserID:   user.ID,
		Username: req.Username, // simpan username ke dalam token

		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime), // waktu kedaluwarsa
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	// Buat token baru dengan metode tanda tangan HMAC SHA256 | Untuk HS256, key adalah string biasa atau []byte
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	// Tanda tangani token dengan secret key
	tokenString, err := token.SignedString(middlewaretype.JwtSalaumKey)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not create token"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Login berhasil",
		"user":    user,
		"expires": expirationTime,
		"token":   tokenString,
	})
}

func RegisterStore(c *gin.Context) {
	var req middlewaretype.AuthRequest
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
	// ----------- Pembuatan JWT Token (Auto-Login setelah Register) -----------
	expirationTime := time.Now().Add(1 * time.Hour)

	claims := &middlewaretype.JwtAuthClaims{
		UserID:   newUser.ID,
		Username: newUser.Username,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	tokenString, err := token.SignedString(middlewaretype.JwtSalaumKey)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Registrasi berhasil, namun gagal membuat token"})
		return
	}

	// Field Password otomatis tidak ikut terkirim berkat tag `json:"-"` pada dbtype.User
	c.JSON(http.StatusCreated, gin.H{
		"message": "Registrasi berhasil",
		"data":    newUser,
		"expires": expirationTime,
		"token":   tokenString,
	})
}
