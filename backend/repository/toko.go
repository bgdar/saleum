package repository

import (
	"context"
	"saleum/db"
	"saleum/types/dbtype"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/attributevalue"
	"github.com/aws/aws-sdk-go-v2/feature/dynamodb/expression"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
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
