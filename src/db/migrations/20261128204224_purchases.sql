CREATE TABLE "purchase_buyers" (
	"gift_id" integer NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" integer NOT NULL,
	CONSTRAINT "purchase_buyers_gift_id_user_id_pk" PRIMARY KEY("gift_id","user_id")
);
--> statement-breakpoint
CREATE TABLE "purchases" (
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"gift_id" integer PRIMARY KEY NOT NULL,
	"required_buyer_count" integer NOT NULL
);
--> statement-breakpoint
ALTER TABLE "gifts" DROP CONSTRAINT "gifts_purchased_by_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "purchase_buyers" ADD CONSTRAINT "purchase_buyers_gift_id_purchases_gift_id_fk" FOREIGN KEY ("gift_id") REFERENCES "public"."purchases"("gift_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchase_buyers" ADD CONSTRAINT "purchase_buyers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "purchases" ADD CONSTRAINT "purchases_gift_id_gifts_id_fk" FOREIGN KEY ("gift_id") REFERENCES "public"."gifts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
INSERT INTO "purchases" ("gift_id", "required_buyer_count")
SELECT "id", 1 FROM "gifts" WHERE "purchased_by_id" IS NOT NULL;--> statement-breakpoint
INSERT INTO "purchase_buyers" ("gift_id", "user_id")
SELECT "id", "purchased_by_id" FROM "gifts" WHERE "purchased_by_id" IS NOT NULL;--> statement-breakpoint
ALTER TABLE "gifts" DROP COLUMN "purchased_by_id";