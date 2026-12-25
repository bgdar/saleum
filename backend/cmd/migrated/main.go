package main

import (
	"context"
	"log"
	"saleum/db"
	"saleum/migrations"
)

//
//  Hanay untuk Migrated  saja
//

func main() {
	// ctx di bacgroudn berbeda
	ctx := context.Background()

	// perlu inisiaslsais ulang
	db.InitDatabase(ctx)

	if err := migrations.EnsureUserExits(ctx); err != nil {
		log.Fatalf("[MIGRATION] GAGAL: %v", err)
	}

	if err := migrations.EnsureTokoExists(ctx); err != nil {
		log.Fatalf("[MIGRATION] GAGAL: %v", err)
	}
	log.Println("Semua proses migrasi selesai.")

}
