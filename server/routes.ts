import type { Express } from "express";
import { createServer, type Server } from "http";
import cors from "cors";
import { storage } from "./storage";
import { insertUserSchema, insertPostSchema, insertCommentSchema, insertTodoSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Enable CORS for all routes
  app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? '*' : true,
    credentials: false
  }));

  // Users endpoints
  app.get('/api/users', async (req, res) => {
    try {
      const users = await storage.getUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  });

  app.get('/api/users/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch user' });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const result = insertUserSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid user data', details: result.error.errors });
      }
      
      const user = await storage.createUser(result.data);
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create user' });
    }
  });

  app.put('/api/users/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      const result = insertUserSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid user data', details: result.error.errors });
      }
      
      const user = await storage.updateUser(id, result.data);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update user' });
    }
  });

  app.patch('/api/users/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      const result = insertUserSchema.partial().strict().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid user data', details: result.error.errors });
      }
      
      const user = await storage.updateUser(id, result.data);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update user' });
    }
  });

  app.delete('/api/users/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
      
      const deleted = await storage.deleteUser(id);
      if (!deleted) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete user' });
    }
  });

  // Posts endpoints
  app.get('/api/posts', async (req, res) => {
    try {
      let userId: number | null = null;
      
      if (req.query.userId) {
        const parsedUserId = parseInt(req.query.userId as string);
        if (isNaN(parsedUserId)) {
          return res.status(400).json({ error: 'Invalid userId parameter' });
        }
        userId = parsedUserId;
      }
      
      if (userId) {
        const posts = await storage.getPostsByUserId(userId);
        res.json(posts);
      } else {
        const posts = await storage.getPosts();
        res.json(posts);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch posts' });
    }
  });

  app.get('/api/posts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const post = await storage.getPost(id);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch post' });
    }
  });

  app.get('/api/posts/:id/comments', async (req, res) => {
    try {
      const postId = parseInt(req.params.id);
      if (isNaN(postId)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const comments = await storage.getCommentsByPostId(postId);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch comments' });
    }
  });

  app.post('/api/posts', async (req, res) => {
    try {
      const result = insertPostSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid post data', details: result.error.errors });
      }
      
      const post = await storage.createPost(result.data);
      res.status(201).json(post);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create post' });
    }
  });

  app.put('/api/posts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const result = insertPostSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid post data', details: result.error.errors });
      }
      
      const post = await storage.updatePost(id, result.data);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update post' });
    }
  });

  app.patch('/api/posts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const result = insertPostSchema.partial().strict().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid post data', details: result.error.errors });
      }
      
      const post = await storage.updatePost(id, result.data);
      if (!post) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update post' });
    }
  });

  app.delete('/api/posts/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const deleted = await storage.deletePost(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Post not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete post' });
    }
  });

  // Comments endpoints
  app.get('/api/comments', async (req, res) => {
    try {
      let postId: number | null = null;
      
      if (req.query.postId) {
        const parsedPostId = parseInt(req.query.postId as string);
        if (isNaN(parsedPostId)) {
          return res.status(400).json({ error: 'Invalid postId parameter' });
        }
        postId = parsedPostId;
      }
      
      if (postId) {
        const comments = await storage.getCommentsByPostId(postId);
        res.json(comments);
      } else {
        const comments = await storage.getComments();
        res.json(comments);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch comments' });
    }
  });

  app.get('/api/comments/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid comment ID' });
      }
      
      const comment = await storage.getComment(id);
      if (!comment) {
        return res.status(404).json({ error: 'Comment not found' });
      }
      
      res.json(comment);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch comment' });
    }
  });

  app.post('/api/comments', async (req, res) => {
    try {
      const result = insertCommentSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid comment data', details: result.error.errors });
      }
      
      const comment = await storage.createComment(result.data);
      res.status(201).json(comment);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create comment' });
    }
  });

  app.put('/api/comments/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid comment ID' });
      }
      
      const result = insertCommentSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid comment data', details: result.error.errors });
      }
      
      const comment = await storage.updateComment(id, result.data);
      if (!comment) {
        return res.status(404).json({ error: 'Comment not found' });
      }
      
      res.json(comment);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update comment' });
    }
  });

  app.patch('/api/comments/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid comment ID' });
      }
      
      const result = insertCommentSchema.partial().strict().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid comment data', details: result.error.errors });
      }
      
      const comment = await storage.updateComment(id, result.data);
      if (!comment) {
        return res.status(404).json({ error: 'Comment not found' });
      }
      
      res.json(comment);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update comment' });
    }
  });

  app.delete('/api/comments/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid comment ID' });
      }
      
      const deleted = await storage.deleteComment(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Comment not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete comment' });
    }
  });

  // Todos endpoints
  app.get('/api/todos', async (req, res) => {
    try {
      let userId: number | null = null;
      
      if (req.query.userId) {
        const parsedUserId = parseInt(req.query.userId as string);
        if (isNaN(parsedUserId)) {
          return res.status(400).json({ error: 'Invalid userId parameter' });
        }
        userId = parsedUserId;
      }
      
      if (userId) {
        const todos = await storage.getTodosByUserId(userId);
        res.json(todos);
      } else {
        const todos = await storage.getTodos();
        res.json(todos);
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch todos' });
    }
  });

  app.get('/api/todos/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid todo ID' });
      }
      
      const todo = await storage.getTodo(id);
      if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch todo' });
    }
  });

  app.post('/api/todos', async (req, res) => {
    try {
      const result = insertTodoSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid todo data', details: result.error.errors });
      }
      
      const todo = await storage.createTodo(result.data);
      res.status(201).json(todo);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create todo' });
    }
  });

  app.put('/api/todos/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid todo ID' });
      }
      
      const result = insertTodoSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid todo data', details: result.error.errors });
      }
      
      const todo = await storage.updateTodo(id, result.data);
      if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update todo' });
    }
  });

  app.patch('/api/todos/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid todo ID' });
      }
      
      const result = insertTodoSchema.partial().strict().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ error: 'Invalid todo data', details: result.error.errors });
      }
      
      const todo = await storage.updateTodo(id, result.data);
      if (!todo) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      
      res.json(todo);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update todo' });
    }
  });

  app.delete('/api/todos/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid todo ID' });
      }
      
      const deleted = await storage.deleteTodo(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Todo not found' });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete todo' });
    }
  });

  // Metadata endpoints
  app.get('/api/meta/resources', async (req, res) => {
    try {
      const resources = await storage.getResourcesMeta();
      res.json(resources);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch resources metadata' });
    }
  });

  app.get('/api/meta/routes', async (req, res) => {
    try {
      const routes = await storage.getRoutesMeta();
      res.json(routes);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch routes metadata' });
    }
  });

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);

  return httpServer;
}
