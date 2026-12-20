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

// sudah cukup untuk menampung kedua tipe data ( user & soudagar ), karena mengguankan NoSql
func EnsureUserExits(ctx context.Context) error {

	_, err := db.DynamoClient.CreateTable(ctx, &dynamodb.CreateTableInput{
		TableName: aws.String(dbtype.TableUser),
		// Definisi atribut yang menjadi Key
		AttributeDefinitions: []types.AttributeDefinition{
			{
				AttributeName: aws.String("id"),
				AttributeType: types.ScalarAttributeTypeS,
			},
		},
		// Menentukan 'id' sebagai Partition Key (HASH)
		KeySchema: []types.KeySchemaElement{
			{
				AttributeName: aws.String("id"),
				KeyType:       types.KeyTypeHash,
			},
		},
		// Gunakan On-Demand (bayar sesuai pemakaian, tanpa atur RCU/WCU manual)
		BillingMode: types.BillingModePayPerRequest,
	})
	if err != nil {
		// Cek apakah error terjadi karena tabel sudah ada sebelumnya
		var resourceInUse *types.ResourceInUseException
		if errors.As(err, &resourceInUse) {
			log.Printf("[MIGRATION] Info: Tabel '%s' sudah tersedia (dilewati).", dbtype.TableUser)
			return nil
		}
		return fmt.Errorf("gagal membuat tabel '%s': %w", dbtype.TableUser, err)
	}

	// Tunggu hingga tabel selesai dibuat dan berstatus ACTIVE
	waiter := dynamodb.NewTableExistsWaiter(db.DynamoClient)
	err = waiter.Wait(ctx, &dynamodb.DescribeTableInput{
		TableName: aws.String(dbtype.TableUser),
	}, 2*time.Minute)

	if err != nil {
		return fmt.Errorf("timeout atau gagal saat menunggu tabel '%s' aktif: %w", dbtype.TableUser, err)
	}

	return nil

}
