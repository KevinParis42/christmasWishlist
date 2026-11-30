CREATE TABLE "group_members" (
	"group_id" integer NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"user_id" integer NOT NULL,
	CONSTRAINT "group_members_group_id_user_id_pk" PRIMARY KEY("group_id","user_id")
);
--> statement-breakpoint
CREATE TABLE "groups" (
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"creator_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"invite_token" text NOT NULL,
	"name" text NOT NULL,
	CONSTRAINT "groups_invite_token_unique" UNIQUE("invite_token")
);
--> statement-breakpoint
INSERT INTO "groups" ("creator_id", "invite_token", "name")
SELECT "id", replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'Noël famille Paris 2026'
FROM "users" ORDER BY "id" LIMIT 1;--> statement-breakpoint
INSERT INTO "group_members" ("group_id", "user_id")
SELECT "groups"."id", "users"."id" FROM "groups" CROSS JOIN "users";--> statement-breakpoint
ALTER TABLE "wishlists" ADD COLUMN "group_id" integer;--> statement-breakpoint
UPDATE "wishlists" SET "group_id" = (SELECT "id" FROM "groups" ORDER BY "id" LIMIT 1);--> statement-breakpoint
ALTER TABLE "wishlists" ALTER COLUMN "group_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "group_members" ADD CONSTRAINT "group_members_group_id_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."groups"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "group_members" ADD CONSTRAINT "group_members_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "groups" ADD CONSTRAINT "groups_creator_id_users_id_fk" FOREIGN KEY ("creator_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wishlists" ADD CONSTRAINT "wishlists_group_id_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."groups"("id") ON DELETE cascade ON UPDATE no action;