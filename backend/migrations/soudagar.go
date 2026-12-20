package migrations

import (
	"context"
	"log"
	"saleum/db"
	"saleum/types/dbtype"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
)

func CreateNewSaudagar(ctx context.Context, saudagar dbtype.Saudagar) {
	if saudagar.Role == "" {
		saudagar.Role = dbtype.RoleSoudagar
	}

	// MarshalMap otomatis meratakan field dari embedded User berkat tag `dynamodbav:",inline"`
	av, err := attributevalue.MarshalMap(saudagar)
	if err != nil {
		log.Printf("Failed to marshal saudagar: %v", err)
		return
	}

	_, err = db.DynamoClient.PutItem(ctx, &dynamodb.PutItemInput{
		// Karena Saudagar memiliki primary key id dari User, item Saudagar bisa langsung disimpan ke dbtype.TableUser ("Users") tanpa perlu membuat tabel baru—cukup dibedakan lewat atribut role.
		TableName:           aws.String(dbtype.TableUser), // Disimpan di tabel Users yang sama
		Item:                av,
		ConditionExpression: aws.String("attribute_not_exists(id)"), // Cegah timpa jika ID ada
	})
	if err != nil {
		log.Printf("Failed to insert saudagar: %v", err)
		return
	}
}
