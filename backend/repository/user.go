package repository

import (
	"context"
	"fmt"
	"log"
	"saleum/db"
	"saleum/types/dbtype"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/expression"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

func CreateNewUser(ctx context.Context, user dbtype.User) {
	av, _ := attributevalue.MarshalMap(user)

	_, err := db.DynamoClient.PutItem(ctx, &dynamodb.PutItemInput{
		TableName:           aws.String(dbtype.TableUser),
		Item:                av,
		ConditionExpression: aws.String("attribute_not_exists(id)"), // Cegah timpa jika ID ada
	})

	if err != nil {
		log.Printf("Failed to insert item: %v or db not connected ", err)
		return
	}

}

func GetUserByID(ctx context.Context, id string) (dbtype.User, error) {
	var user dbtype.User

	// Siapkan Primary Key pencarian
	key, err := attributevalue.MarshalMap(map[string]string{
		"id": id,
	})
	if err != nil {
		log.Printf("Failed to marshal key: %v", err)
		return user, err
	}

	res, err := db.DynamoClient.GetItem(ctx, &dynamodb.GetItemInput{
		TableName:      aws.String(dbtype.TableUser),
		Key:            key,
		ConsistentRead: aws.Bool(true), // Pastikan membaca data terbaru
	})
	if err != nil {
		log.Printf("Failed to get item: %v or db not connected", err)
		return user, err
	}

	// Cek jika item tidak ditemukan di database
	if res.Item == nil {
		return user, fmt.Errorf("user dengan id '%s' tidak ditemukan", id)
	}

	// Konversi hasil map DynamoDB ke struct dbtype.User
	err = attributevalue.UnmarshalMap(res.Item, &user)
	if err != nil {
		log.Printf("Failed to unmarshal user: %v", err)
		return user, err
	}

	return user, nil
}

func FindUserByUsername(ctx context.Context, username string) (*dbtype.User, error) {
	filt := expression.Name("name").Equal(expression.Value(username))
	expr, err := expression.NewBuilder().WithFilter(filt).Build()
	if err != nil {
		return nil, err
	}

	res, err := db.DynamoClient.Scan(ctx, &dynamodb.ScanInput{
		TableName:                 aws.String(dbtype.TableUser),
		FilterExpression:          expr.Filter(),
		ExpressionAttributeNames:  expr.Names(),
		ExpressionAttributeValues: expr.Values(),
	})
	if err != nil {
		return nil, err
	}

	if len(res.Items) == 0 {
		return nil, nil
	}

	var user dbtype.User
	if err := attributevalue.UnmarshalMap(res.Items[0], &user); err != nil {
		return nil, err
	}
	return &user, nil
}

func UpdateUsername(ctx context.Context, id string, newUsername string) {
	key, _ := attributevalue.MarshalMap(map[string]string{
		"id": id,
	})

	// Bangun ekspresi update untuk kolom 'name' (sesuai tag dynamodbav:"name")
	upd := expression.Set(expression.Name("name"), expression.Value(newUsername))
	// Pastikan item benar-benar ada sebelum di-update (mencegah upsert item kosong)
	cond := expression.AttributeExists(expression.Name("id"))

	expr, err := expression.NewBuilder().
		WithUpdate(upd).
		WithCondition(cond).
		Build()
	if err != nil {
		log.Printf("Failed to build update expression: %v", err)
		return
	}

	_, err = db.DynamoClient.UpdateItem(ctx, &dynamodb.UpdateItemInput{
		TableName:                 aws.String(dbtype.TableUser),
		Key:                       key,
		UpdateExpression:          expr.Update(),
		ConditionExpression:       expr.Condition(),
		ExpressionAttributeNames:  expr.Names(),
		ExpressionAttributeValues: expr.Values(),
		ReturnValues:              types.ReturnValueAllNew,
	})
	if err != nil {
		log.Printf("Failed to update item: %v or db not connected", err)
		return
	}
}

func DeleteUserByID(ctx context.Context, id string) {
	key, _ := attributevalue.MarshalMap(map[string]string{
		"id": id,
	})

	_, err := db.DynamoClient.DeleteItem(ctx, &dynamodb.DeleteItemInput{
		TableName:           aws.String(dbtype.TableUser),
		Key:                 key,
		ConditionExpression: aws.String("attribute_exists(id)"), // Gagal jika ID tidak ditemukan
	})
	if err != nil {
		log.Printf("Failed to delete item: %v or db not connected", err)
		return
	}
}
