package db

import (
	"context"
	"log"

	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/dynamodb"
	"github.com/aws/aws-sdk-go-v2/service/s3"
	// * bgdar : rencanaya mau pakai supabase tapi ukuranya sikit
	// "github.com/supabase-community/supabase-go"
)

//
// var Client *supabase.Client
//
// func InitSupabase() {
//
// 	apiSupabaseUrl := os.Getenv("NEXT_PUBLIC_SUPABASE_URL")
// 	apiSupabaseKey := os.Getenv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY")
// 	var err error
// 	Client, err = supabase.NewClient(apiSupabaseUrl, apiSupabaseKey, nil)
//
// 	if err != nil {
// 		log.Fatalf("Failed to initialize Supabase client: %v", err)
// 	}
// }

var (
	DynamoClient *dynamodb.Client
	S3Client     *s3.Client
)

func InitDatabase(ctx context.Context) {

	//  secara otomatis membaca dan memuat seluruh environment variables AWS yang diperlukan tanpa perlu konfigurasi manual di dalam kode.
	cfg, err := config.LoadDefaultConfig(ctx)
	if err != nil {
		log.Fatalf("Unable to load SDK config: %v", err)
	}

	// Assign to the global variables using '=' (DO NOT use ':=')
	DynamoClient = dynamodb.NewFromConfig(cfg)
	S3Client = s3.NewFromConfig(cfg)

	// * bgdar : Manual COnfig
	// cfg, err := config.LoadDefaultConfig(ctx)
	// if err != nil {
	// 	log.Fatalf("Tidak bisa load SDK config , %v \n\n coba aktifkan di aws cli", err)
	// }
	//
	// s3Client := s3.NewFromConfig(cfg)
	//
	// result, err := s3Client.ListBuckets(ctx, &s3.ListBucketsInput{})
	//
	// if err != nil {
	// 	log.Fatalf("failed to list buckets, %v", err)
	// }
	//
	// fmt.Println("Connected! Your S3 Buckets:")
	// for _, bucket := range result.Buckets {
	// 	fmt.Printf("- %s\n", *bucket.Name)
	// }

}
