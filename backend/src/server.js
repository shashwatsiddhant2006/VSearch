import cors from "cors";
import express from "express";
import {
  communityPosts as seedCommunityPosts,
  notifications as seedNotifications,
  profiles as seedProfiles,
  projects as seedProjects
} from "./data.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());

const clone = (value) => JSON.parse(JSON.stringify(value));

const db = {
  profiles: clone(seedProfiles),
  projects: clone(seedProjects),
  notifications: clone(seedNotifications),
  communityPosts: clone(seedCommunityPosts)
};

const normalize = (value = "") => String(value).trim().toLowerCase();

const parsePositiveInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return fallback;
  }
  return parsed;
};

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const includesQuery = (fields, normalizedQuery) => {
  if (!normalizedQuery) {
    return true;
  }
  return fields.some((field) => normalize(field).includes(normalizedQuery));
};

const getLead = (leadUserId) => {
  const lead = db.profiles.find((profile) => profile.userId === leadUserId);
  if (!lead) {
    return null;
  }

  return {
    userId: lead.userId,
    name: lead.name,
    headline: lead.headline,
    avatar: lead.avatar
  };
};

const withLead = (project) => ({
  ...project,
  lead: getLead(project.leadUserId)
});

const sendNotFound = (res, entity) =>
  res.status(404).json({
    error: `${entity} not found`
  });

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "vsearch-backend",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/search", (req, res) => {
  const query = normalize(req.query.q);
  const type = normalize(req.query.type) || "all";

  const matchedProjects = db.projects.filter((project) =>
    includesQuery([project.title, project.description, project.tags.join(" ")], query)
  );

  const matchedProfiles = db.profiles.filter((profile) =>
    includesQuery([profile.name, profile.headline, profile.bio, profile.skills.join(" ")], query)
  );

  res.json({
    query: req.query.q || "",
    total:
      (type === "all" || type === "projects" ? matchedProjects.length : 0) +
      (type === "all" || type === "people" ? matchedProfiles.length : 0),
    projects: type === "people" ? [] : matchedProjects.map(withLead),
    profiles: type === "projects" ? [] : matchedProfiles
  });
});

app.get("/api/projects", (req, res) => {
  const query = normalize(req.query.q);
  const status = normalize(req.query.status);
  const tag = normalize(req.query.tag);
  const offset = parsePositiveInt(req.query.offset, 0);
  const limit = Math.min(parsePositiveInt(req.query.limit, 20), 100);

  const filtered = db.projects.filter((project) => {
    if (status && normalize(project.status) !== status) {
      return false;
    }

    if (tag && !project.tags.some((projectTag) => normalize(projectTag) === tag)) {
      return false;
    }

    return includesQuery([project.title, project.description, project.tags.join(" ")], query);
  });

  const paginated = filtered.slice(offset, offset + limit).map(withLead);

  res.json({
    data: paginated,
    meta: {
      total: filtered.length,
      offset,
      limit
    }
  });
});

app.get("/api/projects/:projectId", (req, res) => {
  const projectId = normalize(req.params.projectId);
  const project = db.projects.find((item) => normalize(item.id) === projectId);

  if (!project) {
    return sendNotFound(res, "Project");
  }

  return res.json({
    data: withLead(project)
  });
});

app.post("/api/projects", (req, res) => {
  const title = String(req.body.title || "").trim();
  const description = String(req.body.description || "").trim();
  const tags = Array.isArray(req.body.tags)
    ? req.body.tags.map((tag) => String(tag).trim()).filter(Boolean)
    : [];
  const status = String(req.body.status || "Planning").trim();
  const leadUserId = String(req.body.leadUserId || "anushka").trim();
  const icon = String(req.body.icon || "work").trim();

  if (title.length < 3) {
    return res.status(400).json({ error: "title must be at least 3 characters long" });
  }

  if (description.length < 20) {
    return res.status(400).json({ error: "description must be at least 20 characters long" });
  }

  const leadExists = db.profiles.some((profile) => profile.userId === leadUserId);
  if (!leadExists) {
    return res.status(400).json({ error: "leadUserId does not exist" });
  }

  const baseId = slugify(title) || "project";
  let id = baseId;
  let suffix = 1;
  while (db.projects.some((project) => project.id === id)) {
    id = `${baseId}-${suffix}`;
    suffix += 1;
  }

  const newProject = {
    id,
    title,
    description,
    status,
    icon,
    tags,
    leadUserId,
    openRoles: Array.isArray(req.body.openRoles) ? req.body.openRoles : [],
    startedAt: new Date().toISOString()
  };

  db.projects.unshift(newProject);

  return res.status(201).json({
    data: withLead(newProject)
  });
});

app.get("/api/profiles", (req, res) => {
  const query = normalize(req.query.q);
  const skill = normalize(req.query.skill);
  const offset = parsePositiveInt(req.query.offset, 0);
  const limit = Math.min(parsePositiveInt(req.query.limit, 20), 100);

  const filtered = db.profiles.filter((profile) => {
    if (skill && !profile.skills.some((item) => normalize(item) === skill)) {
      return false;
    }

    return includesQuery([profile.name, profile.headline, profile.bio, profile.skills.join(" ")], query);
  });

  const paginated = filtered.slice(offset, offset + limit).map((profile) => {
    const projectCount = db.projects.filter((project) => project.leadUserId === profile.userId).length;
    return { ...profile, projectCount };
  });

  res.json({
    data: paginated,
    meta: {
      total: filtered.length,
      offset,
      limit
    }
  });
});

app.get("/api/profiles/:userId", (req, res) => {
  const userId = normalize(req.params.userId);
  const profile = db.profiles.find((item) => normalize(item.userId) === userId);

  if (!profile) {
    return sendNotFound(res, "Profile");
  }

  const projects = db.projects.filter((project) => project.leadUserId === profile.userId).map(withLead);

  return res.json({
    data: {
      ...profile,
      projects
    }
  });
});

app.get("/api/notifications", (req, res) => {
  const userId = normalize(req.query.userId) || "viewer";
  const unreadOnly = normalize(req.query.unreadOnly) === "true";

  const filtered = db.notifications.filter((notification) => {
    if (normalize(notification.userId) !== userId) {
      return false;
    }
    if (unreadOnly && notification.isRead) {
      return false;
    }
    return true;
  });

  const unreadCount = db.notifications.filter(
    (notification) => normalize(notification.userId) === userId && !notification.isRead
  ).length;

  res.json({
    data: filtered,
    meta: {
      total: filtered.length,
      unreadCount
    }
  });
});

app.patch("/api/notifications/:id/read", (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const notification = db.notifications.find((item) => item.id === id);

  if (!notification) {
    return sendNotFound(res, "Notification");
  }

  notification.isRead = true;

  return res.json({
    data: notification
  });
});

app.get("/api/community/posts", (req, res) => {
  const tab = normalize(req.query.tab) || "latest";
  const query = normalize(req.query.q);

  let posts = db.communityPosts.filter((post) =>
    includesQuery([post.title, post.body, post.category, post.user.name], query)
  );

  if (tab === "trending") {
    posts = posts.sort((a, b) => b.upvotes - a.upvotes);
  } else if (tab === "unanswered") {
    posts = posts.sort((a, b) => a.comments - b.comments);
  } else {
    posts = posts.sort((a, b) => b.id - a.id);
  }

  res.json({
    data: posts
  });
});

app.post("/api/community/posts", (req, res) => {
  const userName = String(req.body.userName || "").trim();
  const title = String(req.body.title || "").trim();
  const body = String(req.body.body || "").trim();
  const category = String(req.body.category || "General").trim();

  if (userName.length < 2 || title.length < 5 || body.length < 10) {
    return res.status(400).json({
      error: "userName, title, and body are required with minimum lengths"
    });
  }

  const nextId = db.communityPosts.length ? Math.max(...db.communityPosts.map((post) => post.id)) + 1 : 1;
  const post = {
    id: nextId,
    user: {
      name: userName,
      avatar: "https://i.pravatar.cc/150?img=11",
      time: "just now"
    },
    category,
    title,
    body,
    upvotes: 0,
    comments: 0
  };

  db.communityPosts.unshift(post);

  return res.status(201).json({
    data: post
  });
});

app.use("/api", (_req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    error: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`VSearch backend running at http://localhost:${PORT}`);
});
