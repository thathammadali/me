import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_tags" AS ENUM('visualization', 'animation', 'ar', 'environment', 'frontend', 'backend', 'infra', 'llm', 'rag', 'ml');
  CREATE TYPE "public"."enum_projects_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_projects_blocks_text_kind" AS ENUM('context', 'process', 'reflection', 'other');
  CREATE TYPE "public"."enum_projects_blocks_gallery_aspect" AS ENUM('4/5', '4/3', '16/9', '1/1');
  CREATE TYPE "public"."enum_projects_blocks_model_stage_scene_key" AS ENUM('generic');
  CREATE TYPE "public"."enum_projects_blocks_model_stage_lighting" AS ENUM('studio', 'soft', 'contrast');
  CREATE TYPE "public"."enum_projects_blocks_model_stage_camera" AS ENUM('front', 'three-quarter', 'top');
  CREATE TYPE "public"."enum_projects_blocks_screenshots_aspect" AS ENUM('4/5', '4/3', '16/9', '1/1');
  CREATE TYPE "public"."enum_projects_blocks_video_aspect" AS ENUM('4/5', '4/3', '16/9', '1/1');
  CREATE TYPE "public"."enum_projects_blocks_transcript_messages_role" AS ENUM('user', 'agent');
  CREATE TYPE "public"."enum_projects_type" AS ENUM('3d', 'web', 'ai');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_stage_scene_key" AS ENUM('generic');
  CREATE TYPE "public"."enum_projects_stage_lighting" AS ENUM('studio', 'soft', 'contrast');
  CREATE TYPE "public"."enum_projects_stage_camera" AS ENUM('front', 'three-quarter', 'top');
  CREATE TYPE "public"."enum__projects_v_version_tags" AS ENUM('visualization', 'animation', 'ar', 'environment', 'frontend', 'backend', 'infra', 'llm', 'rag', 'ml');
  CREATE TYPE "public"."enum__projects_v_version_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_text_kind" AS ENUM('context', 'process', 'reflection', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_gallery_aspect" AS ENUM('4/5', '4/3', '16/9', '1/1');
  CREATE TYPE "public"."enum__projects_v_blocks_model_stage_scene_key" AS ENUM('generic');
  CREATE TYPE "public"."enum__projects_v_blocks_model_stage_lighting" AS ENUM('studio', 'soft', 'contrast');
  CREATE TYPE "public"."enum__projects_v_blocks_model_stage_camera" AS ENUM('front', 'three-quarter', 'top');
  CREATE TYPE "public"."enum__projects_v_blocks_screenshots_aspect" AS ENUM('4/5', '4/3', '16/9', '1/1');
  CREATE TYPE "public"."enum__projects_v_blocks_video_aspect" AS ENUM('4/5', '4/3', '16/9', '1/1');
  CREATE TYPE "public"."enum__projects_v_blocks_transcript_messages_role" AS ENUM('user', 'agent');
  CREATE TYPE "public"."enum__projects_v_version_type" AS ENUM('3d', 'web', 'ai');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_stage_scene_key" AS ENUM('generic');
  CREATE TYPE "public"."enum__projects_v_version_stage_lighting" AS ENUM('studio', 'soft', 'contrast');
  CREATE TYPE "public"."enum__projects_v_version_stage_camera" AS ENUM('front', 'three-quarter', 'top');
  CREATE TYPE "public"."enum_models_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_models_processing_status" AS ENUM('queued', 'processing', 'ready', 'failed');
  CREATE TYPE "public"."enum_models_processing_budget" AS ENUM('ok', 'soft', 'hard');
  CREATE TYPE "public"."enum_experience_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_experience_kind" AS ENUM('work', 'founder', 'freelance', 'education');
  CREATE TYPE "public"."enum_skills_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_skills_group" AS ENUM('3d', 'web', 'infra', 'ai');
  CREATE TYPE "public"."enum_tools_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_tools_category" AS ENUM('3d', 'web', 'infra', 'ai');
  CREATE TYPE "public"."enum_books_links_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_books_status" AS ENUM('reading', 'finished', 'want', 'abandoned');
  CREATE TYPE "public"."enum_events_visibility" AS ENUM('private', 'public');
  CREATE TYPE "public"."enum_events_source" AS ENUM('manual', 'feed');
  CREATE TYPE "public"."enum_inquiries_reason" AS ENUM('project', 'role', 'other');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'optimizeModel', 'syncCalendar');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'optimizeModel', 'syncCalendar');
  CREATE TYPE "public"."enum_site_socials_kind" AS ENUM('live', 'repo', 'video', 'writeup', 'press', 'other');
  CREATE TYPE "public"."enum_home_story_steps_stage" AS ENUM('model', 'place', 'ship', 'architecture');
  CREATE TABLE "projects_tags" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_projects_tags",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "projects_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"kind" "enum_projects_links_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "projects_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_projects_blocks_text_kind" DEFAULT 'context',
  	"heading" varchar,
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"aspect" "enum_projects_blocks_gallery_aspect" DEFAULT '4/3',
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_turntable" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_model_stage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"model_id" integer,
  	"scene_key" "enum_projects_blocks_model_stage_scene_key" DEFAULT 'generic',
  	"lighting" "enum_projects_blocks_model_stage_lighting" DEFAULT 'studio',
  	"camera" "enum_projects_blocks_model_stage_camera" DEFAULT 'three-quarter',
  	"auto_rotate" boolean DEFAULT false,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"before_label" varchar DEFAULT 'Wireframe',
  	"after_label" varchar DEFAULT 'Render',
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"diagram_id" integer,
  	"notes" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_screenshots" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"aspect" "enum_projects_blocks_screenshots_aspect" DEFAULT '4/3',
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"poster_id" integer,
  	"loop" boolean DEFAULT true,
  	"aspect" "enum_projects_blocks_video_aspect" DEFAULT '4/3',
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_demo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"label" varchar DEFAULT 'Open the demo',
  	"embed" boolean DEFAULT false,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_transcript_messages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" "enum_projects_blocks_transcript_messages_role" DEFAULT 'user',
  	"text" varchar
  );
  
  CREATE TABLE "projects_blocks_transcript" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"disclaimer" varchar DEFAULT 'Synthetic questions, replayed. Student work, not clinical advice.',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_results_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar
  );
  
  CREATE TABLE "projects_blocks_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_previous_paths" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"path" varchar
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"type" "enum_projects_type",
  	"status" "enum_projects_status",
  	"year" numeric,
  	"role" varchar,
  	"hero_id" integer,
  	"hero_video_id" integer,
  	"model_id" integer,
  	"stage_scene_key" "enum_projects_stage_scene_key" DEFAULT 'generic',
  	"stage_lighting" "enum_projects_stage_lighting" DEFAULT 'studio',
  	"stage_camera" "enum_projects_stage_camera" DEFAULT 'three-quarter',
  	"stage_auto_rotate" boolean DEFAULT false,
  	"enable_a_r" boolean DEFAULT false,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"skills_id" integer,
  	"experience_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "_projects_v_version_tags" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_version_tags",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"kind" "enum__projects_v_version_links_kind" DEFAULT 'other',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__projects_v_blocks_text_kind" DEFAULT 'context',
  	"heading" varchar,
  	"body" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"aspect" "enum__projects_v_blocks_gallery_aspect" DEFAULT '4/3',
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_turntable" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_model_stage" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"model_id" integer,
  	"scene_key" "enum__projects_v_blocks_model_stage_scene_key" DEFAULT 'generic',
  	"lighting" "enum__projects_v_blocks_model_stage_lighting" DEFAULT 'studio',
  	"camera" "enum__projects_v_blocks_model_stage_camera" DEFAULT 'three-quarter',
  	"auto_rotate" boolean DEFAULT false,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"before_id" integer,
  	"after_id" integer,
  	"before_label" varchar DEFAULT 'Wireframe',
  	"after_label" varchar DEFAULT 'Render',
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"diagram_id" integer,
  	"notes" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_screenshots" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"aspect" "enum__projects_v_blocks_screenshots_aspect" DEFAULT '4/3',
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"file_id" integer,
  	"poster_id" integer,
  	"loop" boolean DEFAULT true,
  	"aspect" "enum__projects_v_blocks_video_aspect" DEFAULT '4/3',
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_demo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"label" varchar DEFAULT 'Open the demo',
  	"embed" boolean DEFAULT false,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_transcript_messages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" "enum__projects_v_blocks_transcript_messages_role" DEFAULT 'user',
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_transcript" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"disclaimer" varchar DEFAULT 'Synthetic questions, replayed. Student work, not clinical advice.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_results_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"source" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_results" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_version_previous_paths" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"path" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_type" "enum__projects_v_version_type",
  	"version_status" "enum__projects_v_version_status",
  	"version_year" numeric,
  	"version_role" varchar,
  	"version_hero_id" integer,
  	"version_hero_video_id" integer,
  	"version_model_id" integer,
  	"version_stage_scene_key" "enum__projects_v_version_stage_scene_key" DEFAULT 'generic',
  	"version_stage_lighting" "enum__projects_v_version_stage_lighting" DEFAULT 'studio',
  	"version_stage_camera" "enum__projects_v_version_stage_camera" DEFAULT 'three-quarter',
  	"version_stage_auto_rotate" boolean DEFAULT false,
  	"version_enable_a_r" boolean DEFAULT false,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_slug" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_order" numeric DEFAULT 100,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_projects_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"skills_id" integer,
  	"experience_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "models_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_models_links_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "models" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"poster_id" integer,
  	"notes" varchar,
  	"source" varchar,
  	"license" varchar,
  	"reoptimize" boolean DEFAULT false,
  	"processing_status" "enum_models_processing_status" DEFAULT 'queued',
  	"processing_budget" "enum_models_processing_budget",
  	"processing_original_size" numeric,
  	"processing_optimized_size" numeric,
  	"processing_log" varchar,
  	"stats_vertices" numeric,
  	"stats_triangles" numeric,
  	"stats_meshes" numeric,
  	"stats_materials" numeric,
  	"stats_textures" numeric,
  	"stats_max_texture_size" numeric,
  	"stats_animations" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumb_url" varchar,
  	"sizes_thumb_width" numeric,
  	"sizes_thumb_height" numeric,
  	"sizes_thumb_mime_type" varchar,
  	"sizes_thumb_filesize" numeric,
  	"sizes_thumb_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "experience_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_experience_links_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "experience" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"role" varchar NOT NULL,
  	"organization" varchar NOT NULL,
  	"label" varchar,
  	"kind" "enum_experience_kind" DEFAULT 'work',
  	"start" timestamp(3) with time zone,
  	"end" timestamp(3) with time zone,
  	"current" boolean DEFAULT false,
  	"location" varchar,
  	"summary" varchar,
  	"body" jsonb,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "experience_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"skills_id" integer
  );
  
  CREATE TABLE "skills_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_skills_links_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "skills" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"group" "enum_skills_group" NOT NULL,
  	"description" varchar,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tools_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_tools_links_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "tools" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"category" "enum_tools_category" NOT NULL,
  	"purpose" varchar,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 100,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "books_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_books_links_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "books" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"isbn" varchar,
  	"fetch_metadata" boolean DEFAULT true,
  	"title" varchar NOT NULL,
  	"subtitle" varchar,
  	"authors" varchar,
  	"year" numeric,
  	"cover_id" integer,
  	"status" "enum_books_status" DEFAULT 'reading' NOT NULL,
  	"started_at" timestamp(3) with time zone,
  	"finished_at" timestamp(3) with time zone,
  	"rating" numeric,
  	"notes" jsonb,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"start" timestamp(3) with time zone NOT NULL,
  	"end" timestamp(3) with time zone,
  	"all_day" boolean DEFAULT false,
  	"location" varchar,
  	"url" varchar,
  	"description" varchar,
  	"visibility" "enum_events_visibility" DEFAULT 'private' NOT NULL,
  	"source" "enum_events_source" DEFAULT 'manual',
  	"uid" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "inquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"reason" "enum_inquiries_reason",
  	"project_type" varchar,
  	"message" varchar NOT NULL,
  	"handled" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"meta" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer,
  	"models_id" integer,
  	"media_id" integer,
  	"experience_id" integer,
  	"skills_id" integer,
  	"tools_id" integer,
  	"books_id" integer,
  	"events_id" integer,
  	"inquiries_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"kind" "enum_site_socials_kind" DEFAULT 'other'
  );
  
  CREATE TABLE "site" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar DEFAULT 'Hammad Ali' NOT NULL,
  	"headline" varchar DEFAULT 'I model products, then build the software that ships them.' NOT NULL,
  	"role_line" varchar DEFAULT '3D product visualization, AR and full-stack software.',
  	"intro" jsonb,
  	"portrait_id" integer,
  	"cv_id" integer,
  	"email" varchar,
  	"availability" varchar,
  	"booking_url" varchar,
  	"contact_intro" varchar DEFAULT 'Tell me what you are making. I reply to every message.',
  	"calendar_feed_url" varchar,
  	"books_show_ratings" boolean DEFAULT false,
  	"books_show_notes" boolean DEFAULT false,
  	"meta_description" varchar DEFAULT '3D product visualization and the software that ships it.',
  	"og_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_hero_specs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "home_story_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"stage" "enum_home_story_steps_stage" NOT NULL,
  	"media_id" integer,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_poster_id" integer,
  	"hero_label" varchar,
  	"story_project_id" integer,
  	"story_intro" varchar,
  	"viewer_id" integer,
  	"sections_featured_label" varchar DEFAULT 'Selected work',
  	"sections_featured_heading" varchar DEFAULT 'Work shaped in 3D, shipped in production.',
  	"sections_featured_subtitle" varchar DEFAULT 'A curated look at the 3D visuals, AR experiences and production software I have delivered.',
  	"sections_workflow_label" varchar DEFAULT 'The workflow',
  	"sections_workflow_heading" varchar DEFAULT 'How a flat plane becomes a live product.',
  	"sections_skills_label" varchar DEFAULT 'What I know',
  	"sections_skills_heading" varchar DEFAULT 'What I know, from 3D topology to production systems.',
  	"sections_skills_subtitle" varchar DEFAULT 'Capabilities across 3D visualization, augmented reality, full-stack engineering and applied AI — each backed by real work.',
  	"sections_tools_label" varchar DEFAULT 'The tools',
  	"sections_tools_heading" varchar DEFAULT 'The tools I sculpt, render, and ship with.',
  	"sections_tools_subtitle" varchar DEFAULT 'The modeling suites, rendering pipelines, web frameworks and containers I reach for daily.',
  	"sections_now_label" varchar DEFAULT 'Right now',
  	"sections_now_heading" varchar DEFAULT 'What I am building and reading right now.',
  	"sections_contact_label" varchar DEFAULT 'Let''s talk',
  	"sections_contact_heading" varchar DEFAULT 'Let''s talk. Bring your next product off the canvas.',
  	"sections_contact_button_label" varchar DEFAULT 'Start a project',
  	"sections_contact_note" varchar DEFAULT 'Have a 3D product to visualize, an AR experience to prototype, or software to ship? Tell me what you are making.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "now" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"working_on_id" integer,
  	"working_on_text" varchar,
  	"reading_id" integer,
  	"availability" varchar,
  	"note" varchar,
  	"show_next_event" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "projects_tags" ADD CONSTRAINT "projects_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_specs" ADD CONSTRAINT "projects_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_links" ADD CONSTRAINT "projects_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_text" ADD CONSTRAINT "projects_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_gallery" ADD CONSTRAINT "projects_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_turntable" ADD CONSTRAINT "projects_blocks_turntable_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_model_stage" ADD CONSTRAINT "projects_blocks_model_stage_model_id_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_model_stage" ADD CONSTRAINT "projects_blocks_model_stage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_compare" ADD CONSTRAINT "projects_blocks_compare_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_compare" ADD CONSTRAINT "projects_blocks_compare_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_compare" ADD CONSTRAINT "projects_blocks_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_architecture" ADD CONSTRAINT "projects_blocks_architecture_diagram_id_media_id_fk" FOREIGN KEY ("diagram_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_architecture" ADD CONSTRAINT "projects_blocks_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_screenshots" ADD CONSTRAINT "projects_blocks_screenshots_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_video" ADD CONSTRAINT "projects_blocks_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_video" ADD CONSTRAINT "projects_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_video" ADD CONSTRAINT "projects_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_demo" ADD CONSTRAINT "projects_blocks_demo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_transcript_messages" ADD CONSTRAINT "projects_blocks_transcript_messages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_transcript"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_transcript" ADD CONSTRAINT "projects_blocks_transcript_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_results_items" ADD CONSTRAINT "projects_blocks_results_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_results" ADD CONSTRAINT "projects_blocks_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_previous_paths" ADD CONSTRAINT "projects_previous_paths_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_hero_id_media_id_fk" FOREIGN KEY ("hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_hero_video_id_media_id_fk" FOREIGN KEY ("hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_model_id_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_texts" ADD CONSTRAINT "projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_experience_fk" FOREIGN KEY ("experience_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_tags" ADD CONSTRAINT "_projects_v_version_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_specs" ADD CONSTRAINT "_projects_v_version_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_links" ADD CONSTRAINT "_projects_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text" ADD CONSTRAINT "_projects_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_gallery" ADD CONSTRAINT "_projects_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_turntable" ADD CONSTRAINT "_projects_v_blocks_turntable_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_model_stage" ADD CONSTRAINT "_projects_v_blocks_model_stage_model_id_models_id_fk" FOREIGN KEY ("model_id") REFERENCES "public"."models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_model_stage" ADD CONSTRAINT "_projects_v_blocks_model_stage_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_compare" ADD CONSTRAINT "_projects_v_blocks_compare_before_id_media_id_fk" FOREIGN KEY ("before_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_compare" ADD CONSTRAINT "_projects_v_blocks_compare_after_id_media_id_fk" FOREIGN KEY ("after_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_compare" ADD CONSTRAINT "_projects_v_blocks_compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_architecture" ADD CONSTRAINT "_projects_v_blocks_architecture_diagram_id_media_id_fk" FOREIGN KEY ("diagram_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_architecture" ADD CONSTRAINT "_projects_v_blocks_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_screenshots" ADD CONSTRAINT "_projects_v_blocks_screenshots_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_video" ADD CONSTRAINT "_projects_v_blocks_video_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_video" ADD CONSTRAINT "_projects_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_video" ADD CONSTRAINT "_projects_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_demo" ADD CONSTRAINT "_projects_v_blocks_demo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_transcript_messages" ADD CONSTRAINT "_projects_v_blocks_transcript_messages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_transcript"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_transcript" ADD CONSTRAINT "_projects_v_blocks_transcript_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_results_items" ADD CONSTRAINT "_projects_v_blocks_results_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_results"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_results" ADD CONSTRAINT "_projects_v_blocks_results_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_previous_paths" ADD CONSTRAINT "_projects_v_version_previous_paths_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_hero_id_media_id_fk" FOREIGN KEY ("version_hero_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_hero_video_id_media_id_fk" FOREIGN KEY ("version_hero_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_model_id_models_id_fk" FOREIGN KEY ("version_model_id") REFERENCES "public"."models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_texts" ADD CONSTRAINT "_projects_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_experience_fk" FOREIGN KEY ("experience_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "models_links" ADD CONSTRAINT "models_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "models" ADD CONSTRAINT "models_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "experience_links" ADD CONSTRAINT "experience_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experience_rels" ADD CONSTRAINT "experience_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experience_rels" ADD CONSTRAINT "experience_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "skills_links" ADD CONSTRAINT "skills_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tools_links" ADD CONSTRAINT "tools_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books_links" ADD CONSTRAINT "books_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books" ADD CONSTRAINT "books_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_models_fk" FOREIGN KEY ("models_id") REFERENCES "public"."models"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experience_fk" FOREIGN KEY ("experience_id") REFERENCES "public"."experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inquiries_fk" FOREIGN KEY ("inquiries_id") REFERENCES "public"."inquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_socials" ADD CONSTRAINT "site_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_cv_id_media_id_fk" FOREIGN KEY ("cv_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_hero_specs" ADD CONSTRAINT "home_hero_specs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_story_steps" ADD CONSTRAINT "home_story_steps_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_story_steps" ADD CONSTRAINT "home_story_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_poster_id_media_id_fk" FOREIGN KEY ("hero_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_story_project_id_projects_id_fk" FOREIGN KEY ("story_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_viewer_id_models_id_fk" FOREIGN KEY ("viewer_id") REFERENCES "public"."models"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "now" ADD CONSTRAINT "now_working_on_id_projects_id_fk" FOREIGN KEY ("working_on_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "now" ADD CONSTRAINT "now_reading_id_books_id_fk" FOREIGN KEY ("reading_id") REFERENCES "public"."books"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "projects_tags_order_idx" ON "projects_tags" USING btree ("order");
  CREATE INDEX "projects_tags_parent_idx" ON "projects_tags" USING btree ("parent_id");
  CREATE INDEX "projects_specs_order_idx" ON "projects_specs" USING btree ("_order");
  CREATE INDEX "projects_specs_parent_id_idx" ON "projects_specs" USING btree ("_parent_id");
  CREATE INDEX "projects_links_order_idx" ON "projects_links" USING btree ("_order");
  CREATE INDEX "projects_links_parent_id_idx" ON "projects_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_order_idx" ON "projects_blocks_text" USING btree ("_order");
  CREATE INDEX "projects_blocks_text_parent_id_idx" ON "projects_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_path_idx" ON "projects_blocks_text" USING btree ("_path");
  CREATE INDEX "projects_blocks_gallery_order_idx" ON "projects_blocks_gallery" USING btree ("_order");
  CREATE INDEX "projects_blocks_gallery_parent_id_idx" ON "projects_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_gallery_path_idx" ON "projects_blocks_gallery" USING btree ("_path");
  CREATE INDEX "projects_blocks_turntable_order_idx" ON "projects_blocks_turntable" USING btree ("_order");
  CREATE INDEX "projects_blocks_turntable_parent_id_idx" ON "projects_blocks_turntable" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_turntable_path_idx" ON "projects_blocks_turntable" USING btree ("_path");
  CREATE INDEX "projects_blocks_model_stage_order_idx" ON "projects_blocks_model_stage" USING btree ("_order");
  CREATE INDEX "projects_blocks_model_stage_parent_id_idx" ON "projects_blocks_model_stage" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_model_stage_path_idx" ON "projects_blocks_model_stage" USING btree ("_path");
  CREATE INDEX "projects_blocks_model_stage_model_idx" ON "projects_blocks_model_stage" USING btree ("model_id");
  CREATE INDEX "projects_blocks_compare_order_idx" ON "projects_blocks_compare" USING btree ("_order");
  CREATE INDEX "projects_blocks_compare_parent_id_idx" ON "projects_blocks_compare" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_compare_path_idx" ON "projects_blocks_compare" USING btree ("_path");
  CREATE INDEX "projects_blocks_compare_before_idx" ON "projects_blocks_compare" USING btree ("before_id");
  CREATE INDEX "projects_blocks_compare_after_idx" ON "projects_blocks_compare" USING btree ("after_id");
  CREATE INDEX "projects_blocks_architecture_order_idx" ON "projects_blocks_architecture" USING btree ("_order");
  CREATE INDEX "projects_blocks_architecture_parent_id_idx" ON "projects_blocks_architecture" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_architecture_path_idx" ON "projects_blocks_architecture" USING btree ("_path");
  CREATE INDEX "projects_blocks_architecture_diagram_idx" ON "projects_blocks_architecture" USING btree ("diagram_id");
  CREATE INDEX "projects_blocks_screenshots_order_idx" ON "projects_blocks_screenshots" USING btree ("_order");
  CREATE INDEX "projects_blocks_screenshots_parent_id_idx" ON "projects_blocks_screenshots" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_screenshots_path_idx" ON "projects_blocks_screenshots" USING btree ("_path");
  CREATE INDEX "projects_blocks_video_order_idx" ON "projects_blocks_video" USING btree ("_order");
  CREATE INDEX "projects_blocks_video_parent_id_idx" ON "projects_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_video_path_idx" ON "projects_blocks_video" USING btree ("_path");
  CREATE INDEX "projects_blocks_video_file_idx" ON "projects_blocks_video" USING btree ("file_id");
  CREATE INDEX "projects_blocks_video_poster_idx" ON "projects_blocks_video" USING btree ("poster_id");
  CREATE INDEX "projects_blocks_demo_order_idx" ON "projects_blocks_demo" USING btree ("_order");
  CREATE INDEX "projects_blocks_demo_parent_id_idx" ON "projects_blocks_demo" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_demo_path_idx" ON "projects_blocks_demo" USING btree ("_path");
  CREATE INDEX "projects_blocks_transcript_messages_order_idx" ON "projects_blocks_transcript_messages" USING btree ("_order");
  CREATE INDEX "projects_blocks_transcript_messages_parent_id_idx" ON "projects_blocks_transcript_messages" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_transcript_order_idx" ON "projects_blocks_transcript" USING btree ("_order");
  CREATE INDEX "projects_blocks_transcript_parent_id_idx" ON "projects_blocks_transcript" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_transcript_path_idx" ON "projects_blocks_transcript" USING btree ("_path");
  CREATE INDEX "projects_blocks_results_items_order_idx" ON "projects_blocks_results_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_results_items_parent_id_idx" ON "projects_blocks_results_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_results_order_idx" ON "projects_blocks_results" USING btree ("_order");
  CREATE INDEX "projects_blocks_results_parent_id_idx" ON "projects_blocks_results" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_results_path_idx" ON "projects_blocks_results" USING btree ("_path");
  CREATE INDEX "projects_previous_paths_order_idx" ON "projects_previous_paths" USING btree ("_order");
  CREATE INDEX "projects_previous_paths_parent_id_idx" ON "projects_previous_paths" USING btree ("_parent_id");
  CREATE INDEX "projects_hero_idx" ON "projects" USING btree ("hero_id");
  CREATE INDEX "projects_hero_video_idx" ON "projects" USING btree ("hero_video_id");
  CREATE INDEX "projects_model_idx" ON "projects" USING btree ("model_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "projects_texts_order_parent" ON "projects_texts" USING btree ("order","parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "projects_rels_skills_id_idx" ON "projects_rels" USING btree ("skills_id");
  CREATE INDEX "projects_rels_experience_id_idx" ON "projects_rels" USING btree ("experience_id");
  CREATE INDEX "projects_rels_projects_id_idx" ON "projects_rels" USING btree ("projects_id");
  CREATE INDEX "_projects_v_version_tags_order_idx" ON "_projects_v_version_tags" USING btree ("order");
  CREATE INDEX "_projects_v_version_tags_parent_idx" ON "_projects_v_version_tags" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_specs_order_idx" ON "_projects_v_version_specs" USING btree ("_order");
  CREATE INDEX "_projects_v_version_specs_parent_id_idx" ON "_projects_v_version_specs" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_links_order_idx" ON "_projects_v_version_links" USING btree ("_order");
  CREATE INDEX "_projects_v_version_links_parent_id_idx" ON "_projects_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_text_order_idx" ON "_projects_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_text_parent_id_idx" ON "_projects_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_text_path_idx" ON "_projects_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_gallery_order_idx" ON "_projects_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_gallery_parent_id_idx" ON "_projects_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_gallery_path_idx" ON "_projects_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_turntable_order_idx" ON "_projects_v_blocks_turntable" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_turntable_parent_id_idx" ON "_projects_v_blocks_turntable" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_turntable_path_idx" ON "_projects_v_blocks_turntable" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_model_stage_order_idx" ON "_projects_v_blocks_model_stage" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_model_stage_parent_id_idx" ON "_projects_v_blocks_model_stage" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_model_stage_path_idx" ON "_projects_v_blocks_model_stage" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_model_stage_model_idx" ON "_projects_v_blocks_model_stage" USING btree ("model_id");
  CREATE INDEX "_projects_v_blocks_compare_order_idx" ON "_projects_v_blocks_compare" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_compare_parent_id_idx" ON "_projects_v_blocks_compare" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_compare_path_idx" ON "_projects_v_blocks_compare" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_compare_before_idx" ON "_projects_v_blocks_compare" USING btree ("before_id");
  CREATE INDEX "_projects_v_blocks_compare_after_idx" ON "_projects_v_blocks_compare" USING btree ("after_id");
  CREATE INDEX "_projects_v_blocks_architecture_order_idx" ON "_projects_v_blocks_architecture" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_architecture_parent_id_idx" ON "_projects_v_blocks_architecture" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_architecture_path_idx" ON "_projects_v_blocks_architecture" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_architecture_diagram_idx" ON "_projects_v_blocks_architecture" USING btree ("diagram_id");
  CREATE INDEX "_projects_v_blocks_screenshots_order_idx" ON "_projects_v_blocks_screenshots" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_screenshots_parent_id_idx" ON "_projects_v_blocks_screenshots" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_screenshots_path_idx" ON "_projects_v_blocks_screenshots" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_video_order_idx" ON "_projects_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_video_parent_id_idx" ON "_projects_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_video_path_idx" ON "_projects_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_video_file_idx" ON "_projects_v_blocks_video" USING btree ("file_id");
  CREATE INDEX "_projects_v_blocks_video_poster_idx" ON "_projects_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_projects_v_blocks_demo_order_idx" ON "_projects_v_blocks_demo" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_demo_parent_id_idx" ON "_projects_v_blocks_demo" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_demo_path_idx" ON "_projects_v_blocks_demo" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_transcript_messages_order_idx" ON "_projects_v_blocks_transcript_messages" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_transcript_messages_parent_id_idx" ON "_projects_v_blocks_transcript_messages" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_transcript_order_idx" ON "_projects_v_blocks_transcript" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_transcript_parent_id_idx" ON "_projects_v_blocks_transcript" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_transcript_path_idx" ON "_projects_v_blocks_transcript" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_results_items_order_idx" ON "_projects_v_blocks_results_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_results_items_parent_id_idx" ON "_projects_v_blocks_results_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_results_order_idx" ON "_projects_v_blocks_results" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_results_parent_id_idx" ON "_projects_v_blocks_results" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_results_path_idx" ON "_projects_v_blocks_results" USING btree ("_path");
  CREATE INDEX "_projects_v_version_previous_paths_order_idx" ON "_projects_v_version_previous_paths" USING btree ("_order");
  CREATE INDEX "_projects_v_version_previous_paths_parent_id_idx" ON "_projects_v_version_previous_paths" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_hero_idx" ON "_projects_v" USING btree ("version_hero_id");
  CREATE INDEX "_projects_v_version_version_hero_video_idx" ON "_projects_v" USING btree ("version_hero_video_id");
  CREATE INDEX "_projects_v_version_version_model_idx" ON "_projects_v" USING btree ("version_model_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_texts_order_parent" ON "_projects_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_rels_skills_id_idx" ON "_projects_v_rels" USING btree ("skills_id");
  CREATE INDEX "_projects_v_rels_experience_id_idx" ON "_projects_v_rels" USING btree ("experience_id");
  CREATE INDEX "_projects_v_rels_projects_id_idx" ON "_projects_v_rels" USING btree ("projects_id");
  CREATE INDEX "models_links_order_idx" ON "models_links" USING btree ("_order");
  CREATE INDEX "models_links_parent_id_idx" ON "models_links" USING btree ("_parent_id");
  CREATE INDEX "models_poster_idx" ON "models" USING btree ("poster_id");
  CREATE INDEX "models_updated_at_idx" ON "models" USING btree ("updated_at");
  CREATE INDEX "models_created_at_idx" ON "models" USING btree ("created_at");
  CREATE UNIQUE INDEX "models_filename_idx" ON "models" USING btree ("filename");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumb_sizes_thumb_filename_idx" ON "media" USING btree ("sizes_thumb_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "experience_links_order_idx" ON "experience_links" USING btree ("_order");
  CREATE INDEX "experience_links_parent_id_idx" ON "experience_links" USING btree ("_parent_id");
  CREATE INDEX "experience_updated_at_idx" ON "experience" USING btree ("updated_at");
  CREATE INDEX "experience_created_at_idx" ON "experience" USING btree ("created_at");
  CREATE INDEX "experience_rels_order_idx" ON "experience_rels" USING btree ("order");
  CREATE INDEX "experience_rels_parent_idx" ON "experience_rels" USING btree ("parent_id");
  CREATE INDEX "experience_rels_path_idx" ON "experience_rels" USING btree ("path");
  CREATE INDEX "experience_rels_skills_id_idx" ON "experience_rels" USING btree ("skills_id");
  CREATE INDEX "skills_links_order_idx" ON "skills_links" USING btree ("_order");
  CREATE INDEX "skills_links_parent_id_idx" ON "skills_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "skills_slug_idx" ON "skills" USING btree ("slug");
  CREATE INDEX "skills_updated_at_idx" ON "skills" USING btree ("updated_at");
  CREATE INDEX "skills_created_at_idx" ON "skills" USING btree ("created_at");
  CREATE INDEX "tools_links_order_idx" ON "tools_links" USING btree ("_order");
  CREATE INDEX "tools_links_parent_id_idx" ON "tools_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "tools_slug_idx" ON "tools" USING btree ("slug");
  CREATE INDEX "tools_updated_at_idx" ON "tools" USING btree ("updated_at");
  CREATE INDEX "tools_created_at_idx" ON "tools" USING btree ("created_at");
  CREATE INDEX "books_links_order_idx" ON "books_links" USING btree ("_order");
  CREATE INDEX "books_links_parent_id_idx" ON "books_links" USING btree ("_parent_id");
  CREATE INDEX "books_cover_idx" ON "books" USING btree ("cover_id");
  CREATE UNIQUE INDEX "books_slug_idx" ON "books" USING btree ("slug");
  CREATE INDEX "books_updated_at_idx" ON "books" USING btree ("updated_at");
  CREATE INDEX "books_created_at_idx" ON "books" USING btree ("created_at");
  CREATE INDEX "events_start_idx" ON "events" USING btree ("start");
  CREATE INDEX "events_visibility_idx" ON "events" USING btree ("visibility");
  CREATE UNIQUE INDEX "events_uid_idx" ON "events" USING btree ("uid");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "inquiries_updated_at_idx" ON "inquiries" USING btree ("updated_at");
  CREATE INDEX "inquiries_created_at_idx" ON "inquiries" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_models_id_idx" ON "payload_locked_documents_rels" USING btree ("models_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_experience_id_idx" ON "payload_locked_documents_rels" USING btree ("experience_id");
  CREATE INDEX "payload_locked_documents_rels_skills_id_idx" ON "payload_locked_documents_rels" USING btree ("skills_id");
  CREATE INDEX "payload_locked_documents_rels_tools_id_idx" ON "payload_locked_documents_rels" USING btree ("tools_id");
  CREATE INDEX "payload_locked_documents_rels_books_id_idx" ON "payload_locked_documents_rels" USING btree ("books_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_inquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("inquiries_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_socials_order_idx" ON "site_socials" USING btree ("_order");
  CREATE INDEX "site_socials_parent_id_idx" ON "site_socials" USING btree ("_parent_id");
  CREATE INDEX "site_portrait_idx" ON "site" USING btree ("portrait_id");
  CREATE INDEX "site_cv_idx" ON "site" USING btree ("cv_id");
  CREATE INDEX "site_og_image_idx" ON "site" USING btree ("og_image_id");
  CREATE INDEX "home_hero_specs_order_idx" ON "home_hero_specs" USING btree ("_order");
  CREATE INDEX "home_hero_specs_parent_id_idx" ON "home_hero_specs" USING btree ("_parent_id");
  CREATE INDEX "home_story_steps_order_idx" ON "home_story_steps" USING btree ("_order");
  CREATE INDEX "home_story_steps_parent_id_idx" ON "home_story_steps" USING btree ("_parent_id");
  CREATE INDEX "home_story_steps_media_idx" ON "home_story_steps" USING btree ("media_id");
  CREATE INDEX "home_hero_hero_poster_idx" ON "home" USING btree ("hero_poster_id");
  CREATE INDEX "home_story_story_project_idx" ON "home" USING btree ("story_project_id");
  CREATE INDEX "home_viewer_idx" ON "home" USING btree ("viewer_id");
  CREATE INDEX "home_rels_order_idx" ON "home_rels" USING btree ("order");
  CREATE INDEX "home_rels_parent_idx" ON "home_rels" USING btree ("parent_id");
  CREATE INDEX "home_rels_path_idx" ON "home_rels" USING btree ("path");
  CREATE INDEX "home_rels_media_id_idx" ON "home_rels" USING btree ("media_id");
  CREATE INDEX "home_rels_projects_id_idx" ON "home_rels" USING btree ("projects_id");
  CREATE INDEX "now_working_on_idx" ON "now" USING btree ("working_on_id");
  CREATE INDEX "now_reading_idx" ON "now" USING btree ("reading_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "projects_tags" CASCADE;
  DROP TABLE "projects_specs" CASCADE;
  DROP TABLE "projects_links" CASCADE;
  DROP TABLE "projects_blocks_text" CASCADE;
  DROP TABLE "projects_blocks_gallery" CASCADE;
  DROP TABLE "projects_blocks_turntable" CASCADE;
  DROP TABLE "projects_blocks_model_stage" CASCADE;
  DROP TABLE "projects_blocks_compare" CASCADE;
  DROP TABLE "projects_blocks_architecture" CASCADE;
  DROP TABLE "projects_blocks_screenshots" CASCADE;
  DROP TABLE "projects_blocks_video" CASCADE;
  DROP TABLE "projects_blocks_demo" CASCADE;
  DROP TABLE "projects_blocks_transcript_messages" CASCADE;
  DROP TABLE "projects_blocks_transcript" CASCADE;
  DROP TABLE "projects_blocks_results_items" CASCADE;
  DROP TABLE "projects_blocks_results" CASCADE;
  DROP TABLE "projects_previous_paths" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_texts" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_version_tags" CASCADE;
  DROP TABLE "_projects_v_version_specs" CASCADE;
  DROP TABLE "_projects_v_version_links" CASCADE;
  DROP TABLE "_projects_v_blocks_text" CASCADE;
  DROP TABLE "_projects_v_blocks_gallery" CASCADE;
  DROP TABLE "_projects_v_blocks_turntable" CASCADE;
  DROP TABLE "_projects_v_blocks_model_stage" CASCADE;
  DROP TABLE "_projects_v_blocks_compare" CASCADE;
  DROP TABLE "_projects_v_blocks_architecture" CASCADE;
  DROP TABLE "_projects_v_blocks_screenshots" CASCADE;
  DROP TABLE "_projects_v_blocks_video" CASCADE;
  DROP TABLE "_projects_v_blocks_demo" CASCADE;
  DROP TABLE "_projects_v_blocks_transcript_messages" CASCADE;
  DROP TABLE "_projects_v_blocks_transcript" CASCADE;
  DROP TABLE "_projects_v_blocks_results_items" CASCADE;
  DROP TABLE "_projects_v_blocks_results" CASCADE;
  DROP TABLE "_projects_v_version_previous_paths" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_texts" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "models_links" CASCADE;
  DROP TABLE "models" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "experience_links" CASCADE;
  DROP TABLE "experience" CASCADE;
  DROP TABLE "experience_rels" CASCADE;
  DROP TABLE "skills_links" CASCADE;
  DROP TABLE "skills" CASCADE;
  DROP TABLE "tools_links" CASCADE;
  DROP TABLE "tools" CASCADE;
  DROP TABLE "books_links" CASCADE;
  DROP TABLE "books" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "inquiries" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_socials" CASCADE;
  DROP TABLE "site" CASCADE;
  DROP TABLE "home_hero_specs" CASCADE;
  DROP TABLE "home_story_steps" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_rels" CASCADE;
  DROP TABLE "now" CASCADE;
  DROP TABLE "payload_jobs_stats" CASCADE;
  DROP TYPE "public"."enum_projects_tags";
  DROP TYPE "public"."enum_projects_links_kind";
  DROP TYPE "public"."enum_projects_blocks_text_kind";
  DROP TYPE "public"."enum_projects_blocks_gallery_aspect";
  DROP TYPE "public"."enum_projects_blocks_model_stage_scene_key";
  DROP TYPE "public"."enum_projects_blocks_model_stage_lighting";
  DROP TYPE "public"."enum_projects_blocks_model_stage_camera";
  DROP TYPE "public"."enum_projects_blocks_screenshots_aspect";
  DROP TYPE "public"."enum_projects_blocks_video_aspect";
  DROP TYPE "public"."enum_projects_blocks_transcript_messages_role";
  DROP TYPE "public"."enum_projects_type";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum_projects_stage_scene_key";
  DROP TYPE "public"."enum_projects_stage_lighting";
  DROP TYPE "public"."enum_projects_stage_camera";
  DROP TYPE "public"."enum__projects_v_version_tags";
  DROP TYPE "public"."enum__projects_v_version_links_kind";
  DROP TYPE "public"."enum__projects_v_blocks_text_kind";
  DROP TYPE "public"."enum__projects_v_blocks_gallery_aspect";
  DROP TYPE "public"."enum__projects_v_blocks_model_stage_scene_key";
  DROP TYPE "public"."enum__projects_v_blocks_model_stage_lighting";
  DROP TYPE "public"."enum__projects_v_blocks_model_stage_camera";
  DROP TYPE "public"."enum__projects_v_blocks_screenshots_aspect";
  DROP TYPE "public"."enum__projects_v_blocks_video_aspect";
  DROP TYPE "public"."enum__projects_v_blocks_transcript_messages_role";
  DROP TYPE "public"."enum__projects_v_version_type";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum__projects_v_version_stage_scene_key";
  DROP TYPE "public"."enum__projects_v_version_stage_lighting";
  DROP TYPE "public"."enum__projects_v_version_stage_camera";
  DROP TYPE "public"."enum_models_links_kind";
  DROP TYPE "public"."enum_models_processing_status";
  DROP TYPE "public"."enum_models_processing_budget";
  DROP TYPE "public"."enum_experience_links_kind";
  DROP TYPE "public"."enum_experience_kind";
  DROP TYPE "public"."enum_skills_links_kind";
  DROP TYPE "public"."enum_skills_group";
  DROP TYPE "public"."enum_tools_links_kind";
  DROP TYPE "public"."enum_tools_category";
  DROP TYPE "public"."enum_books_links_kind";
  DROP TYPE "public"."enum_books_status";
  DROP TYPE "public"."enum_events_visibility";
  DROP TYPE "public"."enum_events_source";
  DROP TYPE "public"."enum_inquiries_reason";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_site_socials_kind";
  DROP TYPE "public"."enum_home_story_steps_stage";`)
}
