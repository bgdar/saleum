package migrations

import (
	"context"
	"errors"
	"fmt"
	"log"
	"saleum/db"
	"saleum/types/dbtype"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb/types"
)

func EnsureTokoExists(ctx context.Context) error {
	_, err := db.DynamoClient.CreateTable(ctx, &dynamodb.CreateTableInput{
		TableName: aws.String(dbtype.TableToko),
		AttributeDefinitions: []types.AttributeDefinition{
			{
				AttributeName: aws.String("id"),
				AttributeType: types.ScalarAttributeTypeS,
			},
			{
				AttributeName: aws.String("saudagar_id"),
				AttributeType: types.ScalarAttributeTypeS,
			},
		},
		KeySchema: []types.KeySchemaElement{
			{
				AttributeName: aws.String("id"),
				KeyType:       types.KeyTypeHash, // Primary Key tabel Tokos
			},
		},
		// GSI pengganti Foreign Key agar bisa Query toko berdasarkan saudagar_id
		GlobalSecondaryIndexes: []types.GlobalSecondaryIndex{
			{
				IndexName: aws.String("SaudagarIDIndex"),
				KeySchema: []types.KeySchemaElement{
					{
						AttributeName: aws.String("saudagar_id"),
						KeyType:       types.KeyTypeHash,
					},
				},
				Projection: &types.Projection{
					ProjectionType: types.ProjectionTypeAll, // Kembalikan seluruh atribut Toko
				},
			},
		},
		BillingMode: types.BillingModePayPerRequest,
	})
	if err != nil {
		var resourceInUse *types.ResourceInUseException
		if errors.As(err, &resourceInUse) {
			log.Printf("[MIGRATION] Info: Tabel '%s' sudah tersedia.", dbtype.TableToko)
			return nil
		}
		return fmt.Errorf("gagal membuat tabel '%s': %w", dbtype.TableToko, err)
	}

	waiter := dynamodb.NewTableExistsWaiter(db.DynamoClient)
	return waiter.Wait(ctx, &dynamodb.DescribeTableInput{
		TableName: aws.String(dbtype.TableToko),
	}, 2*time.Minute)
}
