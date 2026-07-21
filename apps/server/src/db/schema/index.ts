import {
  boolean,
  date,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'

import { relations } from 'drizzle-orm'

// ----------------------------------------------------------------
// Enums
// ----------------------------------------------------------------

export const applicationStatusEnum = pgEnum('application_status', [
  'wishlist',        // 気になる
  'applied',         // エントリー済み
  'document_review', // 書類選考中
  'interview',       // 面接中
  'offer',           // 内定
  'rejected',        // 不合格
  'withdrawn',       // 辞退
])

export const aiTargetTypeEnum = pgEnum('ai_target_type', [
  'application',   // 選考へのAI評価
  'company',       // 企業へのAI評価
  'self_analysis', // 自己分析へのAI評価
])

// ----------------------------------------------------------------
// Shared columns
// ----------------------------------------------------------------

const timestamps = {
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().$onUpdate(() => new Date()),
}

// ----------------------------------------------------------------
// Tables
// ----------------------------------------------------------------

export const users = pgTable('users', {
  id:           uuid('id').primaryKey().defaultRandom(),
  email:        varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  name:         varchar('name', { length: 100 }).notNull(),
  ...timestamps,
})

export const selfAnalyses = pgTable('self_analyses', {
  id:                   uuid('id').primaryKey().defaultRandom(),
  userId:               uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  strengths:            text('strengths'),
  weaknesses:           text('weaknesses'),
  values:               text('values'),
  careerGoals:          text('career_goals'),
  preferredIndustries:  text('preferred_industries').array(),
  preferredJobTypes:    text('preferred_job_types').array(),
  preferredCompanySize: text('preferred_company_size'),
  preferredWorkStyle:   text('preferred_work_style'),
  importantFactors:     text('important_factors').array(),
  ...timestamps,
})

export const companies = pgTable('companies', {
  id:       uuid('id').primaryKey().defaultRandom(),
  userId:   uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  name:     varchar('name', { length: 255 }).notNull(),
  industry: varchar('industry', { length: 100 }),
  website:  varchar('website', { length: 500 }),
  memo:     text('memo'),
  ...timestamps,
})

export const applications = pgTable('applications', {
  id:         uuid('id').primaryKey().defaultRandom(),
  userId:     uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  companyId:  uuid('company_id').notNull().references(() => companies.id, { onDelete: 'cascade' }),
  status:     applicationStatusEnum('status').notNull().default('wishlist'),
  nextAction: text('next_action'),
  memo:       text('memo'),
  deadline:   date('deadline'),
  ...timestamps,
})

export const tasks = pgTable('tasks', {
  id:                   uuid('id').primaryKey().defaultRandom(),
  userId:               uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  title:                varchar('title', { length: 255 }).notNull(),
  description:          text('description'),
  dueDate:              date('due_date'),
  isDone:               boolean('is_done').notNull().default(false),
  relatedApplicationId: uuid('related_application_id').references(() => applications.id, { onDelete: 'set null' }),
  ...timestamps,
})

export const aiRecommendations = pgTable('ai_recommendations', {
  id:         uuid('id').primaryKey().defaultRandom(),
  userId:     uuid('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
  targetType: aiTargetTypeEnum('target_type').notNull(),
  targetId:   uuid('target_id').notNull(),
  score:      integer('score'),          // 0–100
  summary:    text('summary'),
  reason:     text('reason'),
  detailJson: jsonb('detail_json'),
  ...timestamps,
})

// ----------------------------------------------------------------
// Relations (for Drizzle relational queries)
// ----------------------------------------------------------------

export const usersRelations = relations(users, ({ many }) => ({
  selfAnalyses:      many(selfAnalyses),
  companies:         many(companies),
  applications:      many(applications),
  tasks:             many(tasks),
  aiRecommendations: many(aiRecommendations),
}))

export const selfAnalysesRelations = relations(selfAnalyses, ({ one }) => ({
  user: one(users, { fields: [selfAnalyses.userId], references: [users.id] }),
}))

export const companiesRelations = relations(companies, ({ one, many }) => ({
  user:         one(users, { fields: [companies.userId], references: [users.id] }),
  applications: many(applications),
}))

export const applicationsRelations = relations(applications, ({ one, many }) => ({
  user:    one(users,     { fields: [applications.userId],    references: [users.id] }),
  company: one(companies, { fields: [applications.companyId], references: [companies.id] }),
  tasks:   many(tasks),
}))

export const tasksRelations = relations(tasks, ({ one }) => ({
  user:        one(users,        { fields: [tasks.userId],               references: [users.id] }),
  application: one(applications, { fields: [tasks.relatedApplicationId], references: [applications.id] }),
}))

export const aiRecommendationsRelations = relations(aiRecommendations, ({ one }) => ({
  user: one(users, { fields: [aiRecommendations.userId], references: [users.id] }),
}))

// ----------------------------------------------------------------
// Inferred TypeScript types
// ----------------------------------------------------------------

export type User            = typeof users.$inferSelect
export type NewUser         = typeof users.$inferInsert

export type SelfAnalysis    = typeof selfAnalyses.$inferSelect
export type NewSelfAnalysis = typeof selfAnalyses.$inferInsert

export type Company         = typeof companies.$inferSelect
export type NewCompany      = typeof companies.$inferInsert

export type Application     = typeof applications.$inferSelect
export type NewApplication  = typeof applications.$inferInsert

export type Task            = typeof tasks.$inferSelect
export type NewTask         = typeof tasks.$inferInsert

export type AiRecommendation    = typeof aiRecommendations.$inferSelect
export type NewAiRecommendation = typeof aiRecommendations.$inferInsert

export type ApplicationStatus = (typeof applicationStatusEnum.enumValues)[number]
export type AiTargetType      = (typeof aiTargetTypeEnum.enumValues)[number]
