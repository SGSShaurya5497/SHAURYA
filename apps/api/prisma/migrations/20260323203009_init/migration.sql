-- CreateEnum
CREATE TYPE "PlanType" AS ENUM ('starter', 'growth', 'enterprise');

-- CreateEnum
CREATE TYPE "CategoryType" AS ENUM ('marble', 'granite', 'tile', 'quartz');

-- CreateEnum
CREATE TYPE "EventType" AS ENUM ('open', 'visualize', 'download', 'share');

-- CreateTable
CREATE TABLE "brands" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "plan" "PlanType" NOT NULL DEFAULT 'starter',
    "stripe_customer_id" TEXT,
    "stripe_subscription_id" TEXT,
    "auth_user_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "brands_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "api_keys" (
    "id" UUID NOT NULL,
    "brand_id" UUID NOT NULL,
    "key" VARCHAR(64) NOT NULL,
    "usage_count" INTEGER NOT NULL DEFAULT 0,
    "monthly_limit" INTEGER NOT NULL DEFAULT 50,
    "last_used" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "api_keys_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "slabs" (
    "id" UUID NOT NULL,
    "brand_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "category" "CategoryType" NOT NULL,
    "sku" TEXT NOT NULL,
    "image_url" TEXT NOT NULL,
    "cloudinary_public_id" TEXT,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "slabs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "visualizations" (
    "id" UUID NOT NULL,
    "brand_id" UUID NOT NULL,
    "slab_id" UUID,
    "output_url" TEXT,
    "processing_time_ms" INTEGER,
    "widget_session_id" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "visualizations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "widget_events" (
    "id" UUID NOT NULL,
    "brand_id" UUID NOT NULL,
    "event" "EventType" NOT NULL,
    "session_id" TEXT,
    "timestamp" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "metadata" JSONB,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "widget_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "brands_email_key" ON "brands"("email");

-- CreateIndex
CREATE UNIQUE INDEX "api_keys_key_key" ON "api_keys"("key");

-- CreateIndex
CREATE INDEX "idx_api_keys_brand_id" ON "api_keys"("brand_id");

-- CreateIndex
CREATE INDEX "idx_api_keys_key" ON "api_keys"("key");

-- CreateIndex
CREATE INDEX "idx_slabs_brand_id" ON "slabs"("brand_id");

-- CreateIndex
CREATE INDEX "idx_slabs_brand_active" ON "slabs"("brand_id", "active");

-- CreateIndex
CREATE INDEX "idx_visualizations_brand" ON "visualizations"("brand_id");

-- CreateIndex
CREATE INDEX "idx_visualizations_time" ON "visualizations"("created_at" DESC);

-- CreateIndex
CREATE INDEX "idx_widget_events_brand" ON "widget_events"("brand_id");

-- CreateIndex
CREATE INDEX "idx_widget_events_session" ON "widget_events"("session_id");

-- AddForeignKey
ALTER TABLE "api_keys" ADD CONSTRAINT "api_keys_brand_id_fkey" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "slabs" ADD CONSTRAINT "slabs_brand_id_fkey" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "visualizations" ADD CONSTRAINT "visualizations_brand_id_fkey" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "visualizations" ADD CONSTRAINT "visualizations_slab_id_fkey" FOREIGN KEY ("slab_id") REFERENCES "slabs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "widget_events" ADD CONSTRAINT "widget_events_brand_id_fkey" FOREIGN KEY ("brand_id") REFERENCES "brands"("id") ON DELETE CASCADE ON UPDATE CASCADE;
