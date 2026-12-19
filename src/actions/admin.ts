'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { requireAdmin, logAdminActivity } from '@/lib/auth/admin';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';
import { calculateReadingTime, slugify } from '@/lib/utils/cn';
import { sanitizeRichHtml } from '@/lib/utils/sanitize';
import {
  aboutSectionSchema,
  achievementSchema,
  blogPostSchema,
  categorySchema,
  certificationSchema,
  educationSchema,
  enquiryNoteSchema,
  enquiryStatusUpdateSchema,
  experienceSchema,
  heroSectionSchema,
  pageSeoSchema,
  personalProfileSchema,
  professionalRoleSchema,
  projectSchema,
  resumeSchema,
  serviceSchema,
  siteSettingsSchema,
  skillSchema,
  socialLinkSchema,
  statisticSchema,
  testimonialSchema,
} from '@/lib/validations/schemas';

type ActionResult<T = unknown> = {
  success: boolean;
  data?: T;
  error?: string;
};

function getDb() {
  const client = createAdminSupabaseClient();
  if (!client) {
    throw new Error('SUPABASE_SECRET_KEY is not configured.');
  }
  return client;
}

function invalidatePortfolio(paths: string[] = ['/']) {
  updateTag('portfolio');
  paths.forEach((p) => revalidatePath(p));
}

export async function savePersonalProfileAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = personalProfileSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || 'Validation failed' };
    }
    const db = getDb();
    const { data: existing } = await db.from('personal_profiles').select('id').limit(1).maybeSingle();
    const res = existing
      ? await db.from('personal_profiles').update(parsed.data).eq('id', existing.id).select('*').single()
      : await db.from('personal_profiles').insert(parsed.data).select('*').single();

    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'personal_profiles',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/', '/about', '/resume', '/contact']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function saveHeroSectionAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = heroSectionSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || 'Validation failed' };
    }
    const db = getDb();
    const { data: existing } = await db.from('hero_sections').select('id').limit(1).maybeSingle();
    const res = existing
      ? await db.from('hero_sections').update(parsed.data).eq('id', existing.id).select('*').single()
      : await db.from('hero_sections').insert(parsed.data).select('*').single();

    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'hero_sections',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertRoleAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = professionalRoleSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('professional_roles').update(payload).eq('id', id).select('*').single()
      : await db.from('professional_roles').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'professional_roles',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteRoleAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('professional_roles').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'delete',
      entityType: 'professional_roles',
      entityId: id,
    });
    invalidatePortfolio(['/']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function saveAboutSectionAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = aboutSectionSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { data: existing } = await db.from('about_sections').select('id').limit(1).maybeSingle();
    const res = existing
      ? await db.from('about_sections').update(parsed.data).eq('id', existing.id).select('*').single()
      : await db.from('about_sections').insert(parsed.data).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'about_sections',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/', '/about']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertStatisticAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = statisticSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('statistics').update(payload).eq('id', id).select('*').single()
      : await db.from('statistics').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'statistics',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteStatisticAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('statistics').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'delete',
      entityType: 'statistics',
      entityId: id,
    });
    invalidatePortfolio(['/']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertExperienceAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = experienceSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('experiences').update(payload).eq('id', id).select('*').single()
      : await db.from('experiences').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'experiences',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/experience', '/resume']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteExperienceAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('experiences').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'experiences',
      entityId: id,
    });
    invalidatePortfolio(['/experience', '/resume']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertEducationAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = educationSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('education').update(payload).eq('id', id).select('*').single()
      : await db.from('education').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'education',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/experience', '/resume']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteEducationAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('education').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'education',
      entityId: id,
    });
    invalidatePortfolio(['/experience', '/resume']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertCertificationAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = certificationSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('certifications').update(payload).eq('id', id).select('*').single()
      : await db.from('certifications').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'certifications',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/experience', '/resume']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteCertificationAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('certifications').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'certifications',
      entityId: id,
    });
    invalidatePortfolio(['/experience', '/resume']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertAchievementAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = achievementSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('achievements').update(payload).eq('id', id).select('*').single()
      : await db.from('achievements').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'achievements',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/experience']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteAchievementAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('achievements').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'achievements',
      entityId: id,
    });
    invalidatePortfolio(['/experience']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertSkillAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = skillSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('skills').update(payload).eq('id', id).select('*').single()
      : await db.from('skills').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'skills',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/', '/skills', '/resume']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteSkillAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('skills').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'delete',
      entityType: 'skills',
      entityId: id,
    });
    invalidatePortfolio(['/', '/skills', '/resume']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertProjectAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = projectSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, technologies, ...payload } = parsed.data;

    const res = id
      ? await db.from('projects').update(payload).eq('id', id).select('*').single()
      : await db.from('projects').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };

    const projectId = res.data.id as string;
    await db.from('project_technologies').delete().eq('project_id', projectId);
    if (technologies.length > 0) {
      await db.from('project_technologies').insert(
        technologies.map((name, idx) => ({
          project_id: projectId,
          name,
          display_order: idx + 1,
        }))
      );
    }

    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'projects',
      entityId: projectId,
    });
    invalidatePortfolio(['/', '/projects', `/projects/${res.data.slug}`, '/sitemap.xml']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('projects').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'projects',
      entityId: id,
    });
    invalidatePortfolio(['/', '/projects', '/sitemap.xml']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertServiceAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = serviceSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, features, faqs, ...payload } = parsed.data;

    const res = id
      ? await db.from('services').update(payload).eq('id', id).select('*').single()
      : await db.from('services').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };

    const serviceId = res.data.id as string;
    await db.from('service_features').delete().eq('service_id', serviceId);
    if (features.length > 0) {
      await db.from('service_features').insert(
        features.map((f, idx) => ({
          service_id: serviceId,
          title: f.title,
          description: f.description ?? null,
          display_order: idx + 1,
        }))
      );
    }

    await db.from('service_faqs').delete().eq('service_id', serviceId);
    if (faqs.length > 0) {
      await db.from('service_faqs').insert(
        faqs.map((faq, idx) => ({
          service_id: serviceId,
          question: faq.question,
          answer: faq.answer,
          display_order: idx + 1,
        }))
      );
    }

    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'services',
      entityId: serviceId,
    });
    invalidatePortfolio(['/', '/services', `/services/${res.data.slug}`, '/sitemap.xml']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteServiceAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('services').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'services',
      entityId: id,
    });
    invalidatePortfolio(['/', '/services', '/sitemap.xml']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertTestimonialAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = testimonialSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('testimonials').update(payload).eq('id', id).select('*').single()
      : await db.from('testimonials').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'testimonials',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteTestimonialAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('testimonials').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'testimonials',
      entityId: id,
    });
    invalidatePortfolio(['/']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertBlogPostAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = blogPostSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, tags, content_html, ...rest } = parsed.data;
    const cleanHtml = sanitizeRichHtml(content_html);
    const reading_time_minutes = calculateReadingTime(cleanHtml);
    const published_at =
      rest.status === 'published' ? new Date().toISOString() : null;

    const payload = {
      ...rest,
      content_html: cleanHtml,
      reading_time_minutes,
      ...(rest.status === 'published' ? { published_at } : {}),
    };

    const res = id
      ? await db.from('blog_posts').update(payload).eq('id', id).select('*').single()
      : await db.from('blog_posts').insert(payload).select('*').single();

    if (res.error) return { success: false, error: res.error.message };

    const postId = res.data.id as string;
    await db.from('blog_post_tags').delete().eq('post_id', postId);

    for (const tagName of tags) {
      const tagSlug = slugify(tagName);
      if (!tagSlug) continue;
      const { data: tagRow } = await db
        .from('blog_tags')
        .upsert({ name: tagName, slug: tagSlug }, { onConflict: 'slug' })
        .select('id')
        .single();
      if (tagRow) {
        await db.from('blog_post_tags').insert({ post_id: postId, tag_id: tagRow.id });
      }
    }

    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: 'blog_posts',
      entityId: postId,
    });
    invalidatePortfolio(['/', '/blog', `/blog/${res.data.slug}`, '/sitemap.xml', '/rss.xml']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteBlogPostAction(id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const { error } = await db.from('blog_posts').update({ deleted_at: new Date().toISOString() }).eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'soft_delete',
      entityType: 'blog_posts',
      entityId: id,
    });
    invalidatePortfolio(['/', '/blog', '/sitemap.xml', '/rss.xml']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertCategoryAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = categorySchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, type, ...payload } = parsed.data;
    const table =
      type === 'project'
        ? 'project_categories'
        : type === 'blog'
        ? 'blog_categories'
        : 'skill_categories';

    const res = id
      ? await db.from(table).update(payload).eq('id', id).select('*').single()
      : await db.from(table).insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: id ? 'update' : 'create',
      entityType: table,
      entityId: res.data.id,
    });
    invalidatePortfolio(['/', '/projects', '/blog', '/skills']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteCategoryAction(type: 'project' | 'blog' | 'skill', id: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    const table =
      type === 'project'
        ? 'project_categories'
        : type === 'blog'
        ? 'blog_categories'
        : 'skill_categories';
    const { error } = await db.from(table).delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'delete',
      entityType: table,
      entityId: id,
    });
    invalidatePortfolio(['/', '/projects', '/blog', '/skills']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertSocialLinkAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = socialLinkSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('social_links').update(payload).eq('id', id).select('*').single()
      : await db.from('social_links').upsert(payload, { onConflict: 'platform' }).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'social_links',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/', '/contact']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function upsertPageSeoAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = pageSeoSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const res = id
      ? await db.from('page_seo').update(payload).eq('id', id).select('*').single()
      : await db.from('page_seo').upsert(payload, { onConflict: 'page_slug' }).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'page_seo',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function saveSiteSettingsAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = siteSettingsSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { data: existing } = await db.from('site_settings').select('id').limit(1).maybeSingle();
    const res = existing
      ? await db.from('site_settings').update(parsed.data).eq('id', existing.id).select('*').single()
      : await db.from('site_settings').insert(parsed.data).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'site_settings',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function saveHomepageSectionsAction(
  sections: Array<{ id: string; is_visible: boolean; display_order: number }>
): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    for (const s of sections) {
      await db
        .from('homepage_sections')
        .update({ is_visible: s.is_visible, display_order: s.display_order })
        .eq('id', s.id);
    }
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'reorder',
      entityType: 'homepage_sections',
    });
    invalidatePortfolio(['/']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function saveResumeAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = resumeSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { id, ...payload } = parsed.data;
    const { data: existing } = await db.from('resumes').select('id').limit(1).maybeSingle();
    const targetId = id || existing?.id;
    const res = targetId
      ? await db.from('resumes').update(payload).eq('id', targetId).select('*').single()
      : await db.from('resumes').insert(payload).select('*').single();
    if (res.error) return { success: false, error: res.error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update',
      entityType: 'resumes',
      entityId: res.data.id,
    });
    invalidatePortfolio(['/', '/resume']);
    return { success: true, data: res.data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function updateEnquiryStatusAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = enquiryStatusUpdateSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { error } = await db
      .from('contact_enquiries')
      .update({ status: parsed.data.status })
      .eq('id', parsed.data.id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'update_status',
      entityType: 'contact_enquiries',
      entityId: parsed.data.id,
      details: { status: parsed.data.status },
    });
    revalidatePath('/admin/enquiries');
    revalidatePath('/admin/dashboard');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function addEnquiryNoteAction(input: unknown): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const parsed = enquiryNoteSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message };
    const db = getDb();
    const { data, error } = await db
      .from('enquiry_notes')
      .insert({
        enquiry_id: parsed.data.enquiry_id,
        author_user_id: admin.userId,
        author_name: admin.adminRecord.full_name,
        note: parsed.data.note,
      })
      .select('*')
      .single();
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'add_note',
      entityType: 'enquiry_notes',
      entityId: data.id,
    });
    revalidatePath('/admin/enquiries');
    return { success: true, data };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function deleteMediaItemAction(id: string, bucket: string, filePath: string): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    await db.storage.from(bucket).remove([filePath]);
    const { error } = await db.from('media_library').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'delete',
      entityType: 'media_library',
      entityId: id,
    });
    revalidatePath('/admin/media');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}

export async function reorderDisplayOrderAction(
  table:
    | 'professional_roles'
    | 'statistics'
    | 'skills'
    | 'projects'
    | 'services'
    | 'experiences'
    | 'education',
  orderedIds: string[]
): Promise<ActionResult> {
  try {
    const admin = await requireAdmin();
    const db = getDb();
    for (let i = 0; i < orderedIds.length; i++) {
      await db.from(table).update({ display_order: i + 1 }).eq('id', orderedIds[i]);
    }
    await logAdminActivity({
      actorUserId: admin.userId,
      actorEmail: admin.email,
      action: 'reorder',
      entityType: table,
    });
    invalidatePortfolio(['/']);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Operation failed' };
  }
}
