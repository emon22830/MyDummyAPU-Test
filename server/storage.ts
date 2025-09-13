import { type User, type InsertUser, type Post, type InsertPost, type Comment, type InsertComment, type Todo, type InsertTodo, type ResourceMeta, type RouteMeta } from "@shared/schema";

export interface IStorage {
  // Users
  getUsers(): Promise<User[]>;
  getUser(id: number): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined>;
  deleteUser(id: number): Promise<boolean>;
  
  // Posts
  getPosts(): Promise<Post[]>;
  getPost(id: number): Promise<Post | undefined>;
  getPostsByUserId(userId: number): Promise<Post[]>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: number, post: Partial<InsertPost>): Promise<Post | undefined>;
  deletePost(id: number): Promise<boolean>;
  
  // Comments
  getComments(): Promise<Comment[]>;
  getComment(id: number): Promise<Comment | undefined>;
  getCommentsByPostId(postId: number): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;
  updateComment(id: number, comment: Partial<InsertComment>): Promise<Comment | undefined>;
  deleteComment(id: number): Promise<boolean>;
  
  // Todos
  getTodos(): Promise<Todo[]>;
  getTodo(id: number): Promise<Todo | undefined>;
  getTodosByUserId(userId: number): Promise<Todo[]>;
  createTodo(todo: InsertTodo): Promise<Todo>;
  updateTodo(id: number, todo: Partial<InsertTodo>): Promise<Todo | undefined>;
  deleteTodo(id: number): Promise<boolean>;
  
  // Metadata
  getResourcesMeta(): Promise<ResourceMeta[]>;
  getRoutesMeta(): Promise<RouteMeta[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private posts: Map<number, Post>;
  private comments: Map<number, Comment>;
  private todos: Map<number, Todo>;
  private resourcesMeta: ResourceMeta[];
  private routesMeta: RouteMeta[];
  private nextUserId: number = 1;
  private nextPostId: number = 1;
  private nextCommentId: number = 1;
  private nextTodoId: number = 1;

  constructor() {
    this.users = new Map();
    this.posts = new Map();
    this.comments = new Map();
    this.todos = new Map();
    this.resourcesMeta = [];
    this.routesMeta = [];
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample Users
    const sampleUsers: User[] = [
      {
        id: 1,
        name: "Leanne Graham",
        username: "Bret",
        email: "Sincere@april.biz",
        phone: "1-770-736-8031 x56442",
        website: "hildegard.org",
        address: "Kulas Light, Apt. 556, Gwenborough, 92998-3874",
        company: "Romaguera-Crona"
      },
      {
        id: 2,
        name: "Ervin Howell",
        username: "Antonette",
        email: "Shanna@melissa.tv",
        phone: "010-692-6593 x09125",
        website: "anastasia.net",
        address: "Victor Plains, Suite 879, Wisokyburgh, 90566-7771",
        company: "Deckow-Crist"
      },
      {
        id: 3,
        name: "Clementine Bauch",
        username: "Samantha",
        email: "Nathan@yesenia.net",
        phone: "1-463-123-4447",
        website: "ramiro.info",
        address: "Douglas Extension, Suite 847, McKenziehaven, 59590-4157",
        company: "Romaguera-Jacobson"
      }
    ];

    sampleUsers.forEach(user => {
      this.users.set(user.id, user);
      this.nextUserId = Math.max(this.nextUserId, user.id + 1);
    });

    // Sample Posts
    const samplePosts: Post[] = [
      {
        id: 1,
        title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
        userId: 1
      },
      {
        id: 2,
        title: "qui est esse",
        body: "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
        userId: 1
      },
      {
        id: 3,
        title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
        body: "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut",
        userId: 1
      }
    ];

    samplePosts.forEach(post => {
      this.posts.set(post.id, post);
      this.nextPostId = Math.max(this.nextPostId, post.id + 1);
    });

    // Sample Comments
    const sampleComments: Comment[] = [
      {
        id: 1,
        name: "id labore ex et quam laborum",
        email: "Eliseo@gardner.biz",
        body: "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium",
        postId: 1
      },
      {
        id: 2,
        name: "quo vero reiciendis velit similique earum",
        email: "Jayne_Kuhic@sydney.com",
        body: "est natus enim nihil est dolore omnis voluptatem numquam\net omnis occaecati quod ullam at\nvoluptatem error expedita pariatur\nnihil sint nostrum voluptatem reiciendis et",
        postId: 1
      }
    ];

    sampleComments.forEach(comment => {
      this.comments.set(comment.id, comment);
      this.nextCommentId = Math.max(this.nextCommentId, comment.id + 1);
    });

    // Sample Todos
    const sampleTodos: Todo[] = [
      {
        id: 1,
        title: "delectus aut autem",
        completed: false,
        userId: 1
      },
      {
        id: 2,
        title: "quis ut nam facilis et officia qui",
        completed: false,
        userId: 1
      },
      {
        id: 3,
        title: "fugiat veniam minus",
        completed: false,
        userId: 1
      }
    ];

    sampleTodos.forEach(todo => {
      this.todos.set(todo.id, todo);
      this.nextTodoId = Math.max(this.nextTodoId, todo.id + 1);
    });

    // Sample Resources Metadata
    this.resourcesMeta = [
      {
        path: "/users",
        count: "50 users",
        description: "User profiles with personal information",
        icon: "Users",
        color: "text-blue-500"
      },
      {
        path: "/posts",
        count: "100 posts",
        description: "Blog posts and articles",
        icon: "FileText",
        color: "text-green-500"
      },
      {
        path: "/comments",
        count: "200 comments",
        description: "Comments on posts",
        icon: "MessageCircle",
        color: "text-orange-500"
      },
      {
        path: "/todos",
        count: "100 todos",
        description: "Task and todo items",
        icon: "CheckSquare",
        color: "text-purple-500"
      }
    ];

    // Sample Routes Metadata
    this.routesMeta = [
      { method: "GET", path: "/posts", description: "Fetch all posts", color: "bg-green-500" },
      { method: "GET", path: "/posts/1", description: "Fetch specific post", color: "bg-green-500" },
      { method: "GET", path: "/posts/1/comments", description: "Fetch post comments", color: "bg-green-500" },
      { method: "GET", path: "/comments?postId=1", description: "Filter comments by post", color: "bg-green-500" },
      { method: "POST", path: "/posts", description: "Create new post", color: "bg-blue-500" },
      { method: "PUT", path: "/posts/1", description: "Update entire post", color: "bg-orange-500" },
      { method: "PATCH", path: "/posts/1", description: "Partial post update", color: "bg-purple-500" },
      { method: "DELETE", path: "/posts/1", description: "Delete post", color: "bg-red-500" }
    ];
  }

  // User methods
  async getUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = { 
      ...insertUser, 
      id: this.nextUserId++,
      phone: insertUser.phone || null,
      website: insertUser.website || null,
      address: insertUser.address || null,
      company: insertUser.company || null
    };
    this.users.set(user.id, user);
    return user;
  }

  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser: User = { ...user, ...userData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async deleteUser(id: number): Promise<boolean> {
    return this.users.delete(id);
  }

  // Post methods
  async getPosts(): Promise<Post[]> {
    return Array.from(this.posts.values());
  }

  async getPost(id: number): Promise<Post | undefined> {
    return this.posts.get(id);
  }

  async getPostsByUserId(userId: number): Promise<Post[]> {
    return Array.from(this.posts.values()).filter(post => post.userId === userId);
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const post: Post = { ...insertPost, id: this.nextPostId++ };
    this.posts.set(post.id, post);
    return post;
  }

  async updatePost(id: number, postData: Partial<InsertPost>): Promise<Post | undefined> {
    const post = this.posts.get(id);
    if (!post) return undefined;
    
    const updatedPost: Post = { ...post, ...postData };
    this.posts.set(id, updatedPost);
    return updatedPost;
  }

  async deletePost(id: number): Promise<boolean> {
    return this.posts.delete(id);
  }

  // Comment methods
  async getComments(): Promise<Comment[]> {
    return Array.from(this.comments.values());
  }

  async getComment(id: number): Promise<Comment | undefined> {
    return this.comments.get(id);
  }

  async getCommentsByPostId(postId: number): Promise<Comment[]> {
    return Array.from(this.comments.values()).filter(comment => comment.postId === postId);
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const comment: Comment = { ...insertComment, id: this.nextCommentId++ };
    this.comments.set(comment.id, comment);
    return comment;
  }

  async updateComment(id: number, commentData: Partial<InsertComment>): Promise<Comment | undefined> {
    const comment = this.comments.get(id);
    if (!comment) return undefined;
    
    const updatedComment: Comment = { ...comment, ...commentData };
    this.comments.set(id, updatedComment);
    return updatedComment;
  }

  async deleteComment(id: number): Promise<boolean> {
    return this.comments.delete(id);
  }

  // Todo methods
  async getTodos(): Promise<Todo[]> {
    return Array.from(this.todos.values());
  }

  async getTodo(id: number): Promise<Todo | undefined> {
    return this.todos.get(id);
  }

  async getTodosByUserId(userId: number): Promise<Todo[]> {
    return Array.from(this.todos.values()).filter(todo => todo.userId === userId);
  }

  async createTodo(insertTodo: InsertTodo): Promise<Todo> {
    const todo: Todo = { 
      ...insertTodo, 
      id: this.nextTodoId++,
      completed: insertTodo.completed ?? false
    };
    this.todos.set(todo.id, todo);
    return todo;
  }

  async updateTodo(id: number, todoData: Partial<InsertTodo>): Promise<Todo | undefined> {
    const todo = this.todos.get(id);
    if (!todo) return undefined;
    
    const updatedTodo: Todo = { ...todo, ...todoData };
    this.todos.set(id, updatedTodo);
    return updatedTodo;
  }

  async deleteTodo(id: number): Promise<boolean> {
    return this.todos.delete(id);
  }

  // Metadata methods
  async getResourcesMeta(): Promise<ResourceMeta[]> {
    return this.resourcesMeta;
  }

  async getRoutesMeta(): Promise<RouteMeta[]> {
    return this.routesMeta;
  }
}

export const storage = new MemStorage();
