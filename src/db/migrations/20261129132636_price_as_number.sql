ALTER TABLE "gifts" ADD COLUMN "currency" text DEFAULT 'EUR' NOT NULL;--> statement-breakpoint
UPDATE "gifts" SET "currency" = CASE WHEN "price" ~ '\$' THEN 'USD' WHEN "price" ~ '£' THEN 'GBP' ELSE 'EUR' END;--> statement-breakpoint
-- Free-text prices such as "1 199,99 €" or "$1,299.99": the last separator followed by one or two digits is the decimal one.
ALTER TABLE "gifts" ALTER COLUMN "price" SET DATA TYPE numeric(10, 2) USING (
  CASE
    WHEN substring("price" from '\d[\d\s  .,]*') IS NULL THEN NULL
    ELSE replace(
      regexp_replace(
        regexp_replace(
          regexp_replace(substring("price" from '\d[\d\s  .,]*'), '[\s  ]', '', 'g'),
          '[.,](\d{1,2})$', 'D\1'
        ),
        '[.,]', '', 'g'
      ),
      'D', '.'
    )::numeric(10, 2)
  END
);
