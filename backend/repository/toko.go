package repository

import (
	"context"
	"fmt"
	"saleum/db"
	"saleum/types/dbtype"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/expression"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

func GetTokoBySaudagarID(ctx context.Context, saudagarID string) ([]dbtype.Toko, error) {
	keyCond := expression.Key("saudagar_id").Equal(expression.Value(saudagarID))
	expr, err := expression.NewBuilder().WithKeyCondition(keyCond).Build()
	if err != nil {
		return nil, err
	}

	res, err := db.DynamoClient.Query(ctx, &dynamodb.QueryInput{
		TableName:                 aws.String(dbtype.TableToko),
		IndexName:                 aws.String("SaudagarIDIndex"),
		KeyConditionExpression:    expr.KeyCondition(),
		ExpressionAttributeNames:  expr.Names(),
		ExpressionAttributeValues: expr.Values(),
	})
	if err != nil {
		return nil, err
	}

	var daftarToko []dbtype.Toko
	err = attributevalue.UnmarshalListOfMaps(res.Items, &daftarToko)
	return daftarToko, err
}

func CreateToko(ctx context.Context, toko dbtype.Toko) error {
	av, err := attributevalue.MarshalMap(toko)
	if err != nil {
		return err
	}

	_, err = db.DynamoClient.PutItem(ctx, &dynamodb.PutItemInput{
		TableName:           aws.String(dbtype.TableToko),
		Item:                av,
		ConditionExpression: aws.String("attribute_not_exists(id)"),
	})
	return err
}

func GetTokoByID(ctx context.Context, id string) (dbtype.Toko, error) {
	var toko dbtype.Toko

	key, err := attributevalue.MarshalMap(map[string]string{
		"id": id,
	})
	if err != nil {
		return toko, err
	}

	res, err := db.DynamoClient.GetItem(ctx, &dynamodb.GetItemInput{
		TableName:      aws.String(dbtype.TableToko),
		Key:            key,
		ConsistentRead: aws.Bool(true),
	})
	if err != nil {
		return toko, err
	}
	if res.Item == nil {
		return toko, fmt.Errorf("toko dengan id '%s' tidak ditemukan", id)
	}

	err = attributevalue.UnmarshalMap(res.Item, &toko)
	return toko, err
}

func GetAllToko(ctx context.Context) ([]dbtype.Toko, error) {
	res, err := db.DynamoClient.Scan(ctx, &dynamodb.ScanInput{
		TableName: aws.String(dbtype.TableToko),
	})
	if err != nil {
		return nil, err
	}

	var daftarToko []dbtype.Toko
	err = attributevalue.UnmarshalListOfMaps(res.Items, &daftarToko)
	return daftarToko, err
}
// Jika mengedit banyak field sekaligus (misalnya form edit toko: nama_toko, deskripsi, alamat, kota, lokasi, no_telepon, is_open) dengan tetap menjaga id, saudagar_id, dan created_at:
func EditToko(ctx context.Context, toko dbtype.Toko) error {
	av, err := attributevalue.MarshalMap(toko)
	if err != nil {
		return err
	}

	_, err = db.DynamoClient.PutItem(ctx, &dynamodb.PutItemInput{
		TableName:           aws.String(dbtype.TableToko),
		Item:                av,
		ConditionExpression: aws.String("attribute_exists(id)"), // Gagal jika toko belum ada
	})
	return err
}



func UpdateTokoFields(ctx context.Context, id string, input  dbtype.UpdateTokoInput) (dbtype.Toko, error) {
	var updated dbtype.Toko

	key, err := attributevalue.MarshalMap(map[string]string{
		"id": id,
	})
	if err != nil {
		return updated, err
	}

	var builder expression.UpdateBuilder
	hasUpdate := false

	if input.NamaToko != nil {
		builder = builder.Set(expression.Name("nama_toko"), expression.Value(*input.NamaToko))
		hasUpdate = true
	}
	if input.Deskripsi != nil {
		builder = builder.Set(expression.Name("deskripsi"), expression.Value(*input.Deskripsi))
		hasUpdate = true
	}
	if input.Alamat != nil {
		builder = builder.Set(expression.Name("alamat"), expression.Value(*input.Alamat))
		hasUpdate = true
	}
	if input.Kota != nil {
		builder = builder.Set(expression.Name("kota"), expression.Value(*input.Kota))
		hasUpdate = true
	}
	if input.Lokasi != nil {
		builder = builder.Set(expression.Name("lokasi"), expression.Value(*input.Lokasi))
		hasUpdate = true
	}
	if input.NoTelepon != nil {
		builder = builder.Set(expression.Name("no_telepon"), expression.Value(*input.NoTelepon))
		hasUpdate = true
	}
	if input.IsOpen != nil {
		builder = builder.Set(expression.Name("is_open"), expression.Value(*input.IsOpen))
		hasUpdate = true
	}

	if !hasUpdate {
		return GetTokoByID(ctx, id)
	}

	cond := expression.AttributeExists(expression.Name("id"))
	expr, err := expression.NewBuilder().
		WithUpdate(builder).
		WithCondition(cond).
		Build()
	if err != nil {
		return updated, err
	}

	res, err := db.DynamoClient.UpdateItem(ctx, &dynamodb.UpdateItemInput{
		TableName:                 aws.String(dbtype.TableToko),
		Key:                       key,
		UpdateExpression:          expr.Update(),
		ConditionExpression:       expr.Condition(),
		ExpressionAttributeNames:  expr.Names(),
		ExpressionAttributeValues: expr.Values(),
		ReturnValues:              types.ReturnValueAllNew,
	})
	if err != nil {
		return updated, err
	}

	err = attributevalue.UnmarshalMap(res.Attributes, &updated)
	return updated, err
}

func UpdateTokoStatusOpen(ctx context.Context, id string, isOpen bool) (dbtype.Toko, error) {
	return UpdateTokoFields(ctx, id, dbtype.UpdateTokoInput{
		IsOpen: &isOpen,
	})
}


func DeleteTokoByID(ctx context.Context, id string) error {
	key, err := attributevalue.MarshalMap(map[string]string{
		"id": id,
	})
	if err != nil {
		return err
	}

	_, err = db.DynamoClient.DeleteItem(ctx, &dynamodb.DeleteItemInput{
		TableName:           aws.String(dbtype.TableToko),
		Key:                 key,
		ConditionExpression: aws.String("attribute_exists(id)"),
	})
	return err
}
