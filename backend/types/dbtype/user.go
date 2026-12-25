package dbtype

const TableUser string = "Users"

const (
	RoleUser     = "user"
	RoleSoudagar = "Saudagar"
)

type User struct {
	ID       string `json:"id" dynamodbav:"id"`
	Username string `json:"username" dynamodbav:"name"`
	// json:"-" mencegah password bocor saat di-encode ke JSON API

	Password string `json:"-" dynamodbav:"password"`

	Email *string `json:"email" dynamodbav:"email,omitempty"` // Bisa bernilai nil atau pointer ke string

}

type Saudagar struct {
	// Diekspor (huruf besar) & inline agar field User rata (flat) di item DynamoDB
	User `dynamodbav:",inline"`
	Role string `json:"role" dynamodbav:"role"`
	// ids string `json:"ids"` // id saudagar
}
